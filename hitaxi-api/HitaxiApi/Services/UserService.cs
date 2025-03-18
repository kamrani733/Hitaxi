using System.Security.Claims;
using Hangfire;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Helper;
using HitaxiApi.Models;
using HitaxiApi.Services;
using Microsoft.AspNetCore.Identity;

public class UserService : IUserService
{
    private readonly UserManager<User> _userManager;
    private readonly ILogger<UserService> _logger;
    private readonly IEmailService _emailService;

    private readonly IUserRepository _userRepository;
    private readonly IAzureStorageService _azureStorageService;

    public UserService(
        UserManager<User> userManager,
        ILogger<UserService> logger,
        IAzureStorageService azureStorageService,
        IUserRepository userRepository,
        IEmailService emailService
    )
    {
        _userRepository = userRepository;
        _userManager = userManager;
        _logger = logger;
        _azureStorageService = azureStorageService;
        _emailService = emailService;
    }

    public async Task<string> UploadProfileImageAsync(IFormFile file, ClaimsPrincipal userPrincipal)
    {
        var allowedExtensions = new[] { ".jpg", ".jpeg", ".png", ".gif" };
        var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
        if (string.IsNullOrEmpty(extension) || !allowedExtensions.Contains(extension))
            throw new ArgumentException("Invalid file type. Allowed types: JPG, JPEG, PNG, GIF.");

        if (file.Length > 5 * 1024 * 1024) // 5MB limit
            throw new ArgumentException("File size exceeds 5MB limit.");

        // Get user ID from token/claims
        var userId = await GetUserIdFromTokenAsync(userPrincipal);
        var existingUser = await _userManager.FindByIdAsync(userId);
        if (existingUser == null)
            throw new Exception("User not found.");

        // If there is already a profile image, schedule its deletion.
        if (
            !string.IsNullOrEmpty(existingUser.ProfileImageUrl)
            && existingUser.ProfileImageUrl.Contains("profile")
        )
        {
            var oldFileName = Path.GetFileName(new Uri(existingUser.ProfileImageUrl).LocalPath);
            BackgroundJob.Enqueue(() => DeleteOldImageAsync(oldFileName));
            _logger.LogInformation(
                "Scheduled deletion for old profile image: {FileName}",
                oldFileName
            );
        }

        // Generate a new unique filename.
        var newFileName = $"{userId}-profile-{Guid.NewGuid()}{extension}";

        // Read file into memory before passing it to Hangfire
        using var memoryStream = new MemoryStream();
        await file.CopyToAsync(memoryStream);
        var fileBytes = memoryStream.ToArray(); // Convert to byte array (Hangfire-friendly)

        Console.WriteLine("Started uploading.");

        // Enqueue the upload job in Hangfire
        BackgroundJob.Enqueue(() => UploadFileToAzure(fileBytes, newFileName, userId));

        Console.WriteLine("Scheduled upload in Hangfire.");

        // Temporarily set the new file name (without the URL yet)
        existingUser.ProfileImageUrl = $"Uploading: {newFileName}";

        // Update user profile with "uploading" status
        await _userRepository.EditUserProfile(existingUser);

        return newFileName;
    }

    // Background job method
    public void UploadFileToAzure(byte[] fileBytes, string fileName, string userId)
    {
        using var stream = new MemoryStream(fileBytes);
        var newImageUrl = _azureStorageService
            .UploadFileAsync(stream, fileName)
            .GetAwaiter()
            .GetResult();

        Console.WriteLine($"Upload completed for {fileName}. Updating user profile...");

        // Update user profile image URL in the database
        UpdateUserProfileImage(newImageUrl, userId);
    }

    public void UpdateUserProfileImage(string newImageUrl, string userId)
    {
        var user = _userManager.FindByIdAsync(userId).GetAwaiter().GetResult();

        if (user != null)
        {
            user.ProfileImageUrl = newImageUrl;
            _userRepository.EditUserProfile(user).GetAwaiter().GetResult();
            Console.WriteLine($"User profile updated for {userId}");
        }
    }

    // This method will delete the old image as a background job
    public async Task DeleteOldImageAsync(string fileName)
    {
        try
        {
            await _azureStorageService.DeleteFileAsync(fileName);
            _logger.LogInformation("Deleted old profile image: {FileName}", fileName);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to delete old profile image: {FileName}", fileName);
            // Optionally, rethrow or handle the error according to your policies.
        }
    }

    public async Task<IdentityResult> RequestForgetPassword(string email)
    {
        var user = await _userManager.FindByEmailAsync(email);
        if (user == null)
            return IdentityResult.Failed(new IdentityError { Description = "User not found." });

        // Delete any existing reset codes for this user
        await _userRepository.DeletePreviousResetCodes(user.Id);

        // Generate a 4-digit code
        var random = new Random();
        var code = random.Next(1000, 9999).ToString();

        // Save the new code with an expiration time (1 day)
        var resetCode = new PasswordResetCode
        {
            UserId = user.Id,
            Code = code,
            ExpirationTime = DateTime.UtcNow.AddMinutes(10),
        };
        await _userRepository.SavePasswordResetCode(resetCode);

        // Send the code to the user's email
        var subject = "HiTaxi Password Reset Code";
        var body =
            $@"
    <h1>HiTaxi Password Reset</h1>
    <p>Your password reset code is: <strong>{code}</strong></p>
    <p>This code will expire in 10 minutes.</p>";

        var emailRequest = new SendEmailRequest
        {
            To = email,
            Subject = subject,
            Body = body,
        };
        _emailService.SendEmail(emailRequest);

        return IdentityResult.Success;
    }

    public async Task<IdentityResult> RequestPasswordReset(string email)
    {
        var user = await _userManager.FindByEmailAsync(email);
        if (user == null)
            return IdentityResult.Failed(new IdentityError { Description = "User not found." });

        // Delete any existing reset codes for this user
        await _userRepository.DeletePreviousResetCodes(user.Id);

        // Generate a 4-digit code
        var random = new Random();
        var code = random.Next(1000, 9999).ToString();

        // Save the new code with an expiration time (1 day)
        var resetCode = new PasswordResetCode
        {
            UserId = user.Id,
            Code = code,
            ExpirationTime = DateTime.UtcNow.AddDays(1),
        };
        await _userRepository.SavePasswordResetCode(resetCode);

        // Send the code to the user's email
        var subject = "HiTaxi Password Reset Code";
        var body =
            $@"
    <h1>HiTaxi Password Reset</h1>
    <p>Your password reset code is: <strong>{code}</strong></p>
    <p>This code will expire in 24 hours.</p>";

        var emailRequest = new SendEmailRequest
        {
            To = email,
            Subject = subject,
            Body = body,
        };
        _emailService.SendEmail(emailRequest);

        return IdentityResult.Success;
    }

    public async Task<IdentityResult> VerifyPasswordResetCode(string userId, string code)
    {
        var resetCode = await _userRepository.GetPasswordResetCode(userId);
        if (
            resetCode == null
            || resetCode.Code != code
            || resetCode.ExpirationTime < DateTime.UtcNow
        )
            return IdentityResult.Failed(
                new IdentityError { Description = "Invalid or expired code." }
            );

        // Remove the code after successful verification
        await _userRepository.RemovePasswordResetCode(resetCode);

        return IdentityResult.Success;
    }

    public async Task<string> GetUserIdFromTokenAsync(ClaimsPrincipal userPrincipal)
    {
        var user = await _userManager.GetUserAsync(userPrincipal);
        return user?.Id ?? throw new InvalidOperationException("User not found.");
    }

    public async Task RemoveRefreshToken(string token)
    {
        await _userRepository.RemoveRefreshToken(token);
    }

    public async Task<RefreshToken?> GetRefreshToken(string refreshToken)
    {
        return await _userRepository.GetRefreshToken(refreshToken);
    }

    public async Task<string> GenerateRefreshToken(RefreshToken refreshToken)
    {
        return await _userRepository.GenerateRefreshToken(refreshToken);
    }

    public async Task<IdentityResult> UpdateUserProfile(UpdateUserRequest request)
    {
        var validationResult = UserRequestValidator.ValidateUpdateUserRequest(request);
        if (!validationResult.Succeeded)
            return validationResult;

        // Check if email is null or empty before calling FindByEmailAsync
        if (string.IsNullOrWhiteSpace(request.Email))
            return IdentityResult.Failed(new IdentityError { Description = "Email is required." });

        var user = await _userManager.FindByEmailAsync(request.Email);
        if (user == null)
            return IdentityResult.Failed(new IdentityError { Description = "User not found." });

        // Update user properties based on request
        if (!string.IsNullOrWhiteSpace(request.FirstName))
            user.FirstName = request.FirstName;
        if (!string.IsNullOrWhiteSpace(request.LastName))
            user.LastName = request.LastName;
        if (!string.IsNullOrWhiteSpace(request.DateOfBirth))
            user.DateOfBirth = request.DateOfBirth;
        if (!string.IsNullOrWhiteSpace(request.ProfileImageUrl))
            user.ProfileImageUrl = request.ProfileImageUrl;
        if (!string.IsNullOrWhiteSpace(request.Gender))
            user.Gender = request.Gender;
        if (!string.IsNullOrWhiteSpace(request.PhoneNumber))
            user.PhoneNumber = request.PhoneNumber;
        return await _userManager.UpdateAsync(user);
    }

    public async Task<IdentityResult> EditUserProfile(EditUserProfile request)
    {
        var validationResult = UserRequestValidator.ValidateEditUserProfileRequest(request);
        if (!validationResult.Succeeded)
            return validationResult;

        // Check if email is null or empty before calling FindByEmailAsync
        if (string.IsNullOrWhiteSpace(request.Email))
            return IdentityResult.Failed(new IdentityError { Description = "Email is required." });

        var user = await _userManager.FindByEmailAsync(request.Email);
        if (user == null)
            return IdentityResult.Failed(new IdentityError { Description = "User not found." });

        // Update user properties based on request
        if (!string.IsNullOrWhiteSpace(request.FirstName))
            user.FirstName = request.FirstName;
        if (!string.IsNullOrWhiteSpace(request.LastName))
            user.LastName = request.LastName;
        if (!string.IsNullOrWhiteSpace(request.ProfileImageUrl))
            user.ProfileImageUrl = request.ProfileImageUrl;
        if (!string.IsNullOrWhiteSpace(request.DateOfBirth))
            user.DateOfBirth = request.DateOfBirth;
        if (!string.IsNullOrWhiteSpace(request.Gender))
            user.Gender = request.Gender;
        if (!string.IsNullOrWhiteSpace(request.PhoneNumber))
            user.PhoneNumber = request.PhoneNumber;
        if (!string.IsNullOrWhiteSpace(request.Country))
            user.Country = request.Country;
        if (!string.IsNullOrWhiteSpace(request.Language))
            user.Language = request.Language;
        user.DarkModeOn = request.IsDarkModeOn;
        // Handle RememberMe
        user.RememberMe = request.RememberMe;

        // Handle NotifKey update
        if (user.NotifKey == null)
        {
            user.NotifKey = new NotifKey();
            _logger.LogWarning("NotifKeys is null in the request.");
        }

        if (request.NotifKeys != null)
        {
            _logger.LogWarning("NotifKeys.p256dh: {p256dh}", request.NotifKeys.p256dh);
            _logger.LogWarning("NotifKeys.auth: {auth}", request.NotifKeys.auth);
            _logger.LogWarning("NotifKeys.url: {url}", request.NotifKeys.url);
            user.NotifKey.p256dh = request.NotifKeys.p256dh ?? user.NotifKey.p256dh;
            user.NotifKey.auth = request.NotifKeys.auth ?? user.NotifKey.auth;
            user.NotifKey.url = request.NotifKeys.url ?? user.NotifKey.url;
        }

        return await _userManager.UpdateAsync(user);
    }

    public async Task<IdentityResult> ResetPassword(
        ResetPasswordRequest request,
        ClaimsPrincipal userPrincipal
    )
    {
        var validationResult = UserRequestValidator.ValidateResetPasswordRequest(request);
        if (!validationResult.Succeeded)
            return validationResult;

        // Get the authenticated user from the ClaimsPrincipal
        var user = await _userManager.GetUserAsync(userPrincipal);
        if (user == null)
            return IdentityResult.Failed(new IdentityError { Description = "User not found." });

        // Reset password directly (requires the old password or uses an admin override)
        var result = await _userManager.RemovePasswordAsync(user);
        if (!result.Succeeded)
            return IdentityResult.Failed(
                new IdentityError { Description = "Failed to remove old password." }
            );

        return await _userManager.AddPasswordAsync(user, request.NewPassword);
    }

    public async Task<User?> GetUserById(string userId)
    {
        var user = await _userRepository.GetUserById(userId);
        if (user == null)
            return null;
        return user;
    }

    public async Task<bool> UpdateHeartbeat(ClaimsPrincipal userClaims)
    {
        var user = await _userManager.GetUserAsync(userClaims);
        if (user == null)
            return false;
        user.IsOnline = true;
        user.LastActiveAt = DateTime.UtcNow;
        return await _userRepository.UpdateHeartbeat(user);
    }

    public async Task<DriverProfile?> CreateDriverProfile(
        CreateDirverProfileRequest request,
        ClaimsPrincipal userPrincipal
    )
    {
        var user = await _userManager.GetUserAsync(userPrincipal);
        if (user == null)
            return null;
        var driverProfile = new DriverProfile
        {
            DriverSubscription = request.Subscription,
            LicenseNumber = request.LicenseNumber,
            LicenseImgUrl = request.LicenseImgUrl,
            Status = request.Status,
            Rating = 0,
            UpdatedAt = DateTime.UtcNow,
            UserId = user.Id,
        };
        return await _userRepository.CreateDriverProfile(driverProfile);
    }

    public async Task<DriverProfile?> EditDriverProfile(
        CreateDirverProfileRequest request,
        string profileId
    )
    {
        return await _userRepository.UpdateAsync(request, profileId);
    }

    public async Task<DriverProfile?> EditDriverSubscription(
        string userId,
        DriverSubscription newSubscription
    )
    {
        var existingProfile = await _userRepository.GetDriverProfileByUserId(userId);

        if (existingProfile == null)
        {
            return null;
        }
        existingProfile.UpdatedAt = DateTime.UtcNow;
        existingProfile.DriverSubscription = newSubscription;
        return await _userRepository.UpdateSubscriptionAsync(existingProfile);
    }

    public async Task<DriverProfile?> GetProfileByUserId(string userId)
    {
        return await _userRepository.GetDriverProfileByUserId(userId);
    }

    public async Task<DriverProfile?> ActiveTheDriver(string userId)
    {
        var existingProfile = await _userRepository.GetDriverProfileByUserId(userId);

        if (existingProfile == null)
        {
            return null;
        }
        existingProfile.UpdatedAt = DateTime.UtcNow;
        existingProfile.Status = 0;
        return await _userRepository.UpdateSubscriptionAsync(existingProfile);
    }
}
