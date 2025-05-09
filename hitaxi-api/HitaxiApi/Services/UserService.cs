using System.Security.Claims;
using Hangfire;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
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
    private const int MaxImageSize = 1 * 1024 * 1024; // 1MB
    private const int MaxDocSize = 5 * 1024 * 1024; // 5MB
    private static readonly Dictionary<
        string,
        (string? LicenseImgUrl, string? DriveInfoDocUrl)
    > _pendingUpdates = new();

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

    public async Task<string> UploadDriverLicenseImageAsync(
        IFormFile file,
        ClaimsPrincipal userPrincipal,
        string? userId = null
    )
    {
        ValidateFile(file, new[] { ".jpg", ".jpeg", ".png", ".gif" }, MaxImageSize);
        if (userId == null)
            userId = await GetUserIdFromTokenAsync(userPrincipal);
        var existingProfile = await _userRepository.GetDriverProfileByUserId(userId);
        if (existingProfile == null)
        {
            var driverProfile = new DriverProfile
            {
                DriverSubscription = DriverSubscription.OneDay,
                LicenseNumber = "",
                LicenseImgUrl = "", // allow empty initially
                Status = DriverStatus.Active,
                Rating = 0,
                UpdatedAt = DateTime.UtcNow,
                UserId = userId,
            };
            existingProfile = await _userRepository.CreateDriverProfile(driverProfile);
            if (existingProfile == null)
                throw new Exception("Creating Driver Profile encountered error.");
        }

        HandleExistingFile(existingProfile.LicenseImgUrl, "license");

        var newFileName = GenerateFileName(userId, "license", file);
        await ScheduleFileUpload(file, newFileName, userId, "License");

        // ✅ Update only the image URL without modifying the PDF status
        existingProfile.LicenseImgUrl = $"Uploading: {newFileName}";

        await _userRepository.UpdateDriverProfileById(existingProfile);
        return newFileName;
    }

    public async Task<string> UploadDriverDocAsync(
        IFormFile file,
        ClaimsPrincipal userPrincipal,
        string? userId
    )
    {
        ValidateFile(file, new[] { ".pdf" }, MaxDocSize);
        if (userId == null)
            userId = await GetUserIdFromTokenAsync(userPrincipal);
        var existingProfile =
            await _userRepository.GetDriverProfileByUserId(userId)
            ?? throw new Exception("User not found.");

        HandleExistingFile(existingProfile.DriveInfoDocUrl, "doc");

        var newFileName = GenerateFileName(userId, "doc", file);
        await ScheduleFileUpload(file, newFileName, userId, "Doc");

        // ✅ Update only the PDF URL without modifying the image status
        existingProfile.DriveInfoDocUrl = $"Uploading: {newFileName}";

        await _userRepository.UpdateDriverProfileById(existingProfile);
        return newFileName;
    }

    public async Task<string> UploadProfileImageAsync(
        IFormFile file,
        ClaimsPrincipal userPrincipal,
        string? userId
    )
    {
        ValidateFile(file, new[] { ".jpg", ".jpeg", ".png", ".gif" }, MaxImageSize);
        if (userId == null)
            userId = await GetUserIdFromTokenAsync(userPrincipal);
        var existingUser =
            await _userManager.FindByIdAsync(userId) ?? throw new Exception("User not found.");

        HandleExistingFile(existingUser.ProfileImageUrl, "profile");

        var newFileName = GenerateFileName(userId, "profile", file);
        await ScheduleFileUpload(file, newFileName, userId, "Profile");

        existingUser.ProfileImageUrl = $"Uploading: {newFileName}";
        await _userRepository.EditUserProfile(existingUser);

        return newFileName;
    }

    public static void ValidateFile(IFormFile file, string[] allowedExtensions, int maxSize)
    {
        var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
        if (string.IsNullOrEmpty(extension) || !allowedExtensions.Contains(extension))
            throw new ArgumentException(
                $"Invalid file type. Allowed types: {string.Join(", ", allowedExtensions)}"
            );

        if (file.Length > maxSize)
            throw new ArgumentException($"File size exceeds {maxSize / (1024 * 1024)}MB limit.");
    }

    public void HandleExistingFile(string? existingFileUrl, string fileType)
    {
        if (!string.IsNullOrEmpty(existingFileUrl) && existingFileUrl.Contains(fileType))
        {
            var oldFileName = Path.GetFileName(new Uri(existingFileUrl).LocalPath);
            BackgroundJob.Enqueue(() => DeleteOldImageAsync(oldFileName));
            _logger.LogInformation("Scheduled deletion for old file: {FileName}", oldFileName);
        }
    }

    private static string GenerateFileName(string userId, string type, IFormFile file)
    {
        return $"{userId}-{type}-{Guid.NewGuid()}{Path.GetExtension(file.FileName).ToLowerInvariant()}";
    }

    public async Task ScheduleFileUpload(
        IFormFile file,
        string fileName,
        string userId,
        string type
    )
    {
        using var memoryStream = new MemoryStream();
        await file.CopyToAsync(memoryStream);
        var fileBytes = memoryStream.ToArray();

        _logger.LogInformation("Started uploading {FileName}", fileName);
        BackgroundJob.Enqueue(() => UploadFileToAzure(fileBytes, fileName, userId, type));
        _logger.LogInformation("Scheduled upload in Hangfire for {FileName}", fileName);
    }

    public void UploadFileToAzure(byte[] fileBytes, string fileName, string userId, string type)
    {
        using var stream = new MemoryStream(fileBytes);
        var newImageUrl = _azureStorageService
            .UploadFileAsync(stream, fileName)
            .GetAwaiter()
            .GetResult();

        _logger.LogInformation(
            "Upload completed for {FileName}. Updating user profile...",
            fileName
        );

        if (type == "Profile")
            UpdateUserProfileImage(newImageUrl, userId);
        else if (type == "Doc")
            UpdateDriverDoc(newImageUrl, userId);
        else
            UpdateDriverLicenseImage(newImageUrl, userId);
    }

    public void UpdateUserProfileImage(string newImageUrl, string userId)
    {
        var user = _userManager.FindByIdAsync(userId).GetAwaiter().GetResult();
        if (user != null)
        {
            user.ProfileImageUrl = newImageUrl;
            _userRepository.EditUserProfile(user).GetAwaiter().GetResult();
            _logger.LogInformation("User profile updated for {UserId}", userId);
        }
    }

    public void UpdateDriverDoc(string newImageUrl, string userId)
    {
        lock (_pendingUpdates)
        {
            if (!_pendingUpdates.ContainsKey(userId))
                _pendingUpdates[userId] = (null, null);

            _pendingUpdates[userId] = (_pendingUpdates[userId].LicenseImgUrl, newImageUrl);
        }

        TryUpdateDriverProfile(userId);
    }

    private void TryUpdateDriverProfile(string userId)
    {
        string? licenseUrl,
            docUrl;

        lock (_pendingUpdates)
        {
            if (
                !_pendingUpdates.TryGetValue(userId, out var urls)
                || urls.LicenseImgUrl == null
                || urls.DriveInfoDocUrl == null
            )
                return; // Wait until both are available

            licenseUrl = urls.LicenseImgUrl;
            docUrl = urls.DriveInfoDocUrl;
            _pendingUpdates.Remove(userId); // Clean up after update
        }

        var driverProfile = _userRepository
            .GetDriverProfileByUserId(userId)
            .GetAwaiter()
            .GetResult();

        if (driverProfile != null)
        {
            driverProfile.LicenseImgUrl = licenseUrl;
            driverProfile.DriveInfoDocUrl = docUrl;
            _userRepository.UpdateDriverProfileById(driverProfile).GetAwaiter().GetResult();
            _logger.LogInformation("Driver profile updated for {UserId}", userId);
        }
    }

    public void UpdateDriverLicenseImage(string newImageUrl, string userId)
    {
        lock (_pendingUpdates)
        {
            if (!_pendingUpdates.ContainsKey(userId))
                _pendingUpdates[userId] = (null, null);

            _pendingUpdates[userId] = (newImageUrl, _pendingUpdates[userId].DriveInfoDocUrl);
        }

        TryUpdateDriverProfile(userId);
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

        await _emailService.SendEmailAsync(
            new SendEmailRequest
            {
                To = email,
                Subject = subject,
                Body = body,
            }
        );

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

        await _emailService.SendEmailAsync(
            new SendEmailRequest
            {
                To = email,
                Subject = subject,
                Body = body,
            }
        );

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
        {
            var validationResult = UserRequestValidator.ValidateUpdateUserRequest(request);
            if (!validationResult.Succeeded)
                return validationResult;

            // Check if email is null or empty before calling FindByEmailAsync
            if (string.IsNullOrWhiteSpace(request.Email))
                return IdentityResult.Failed(
                    new IdentityError { Description = "Email is required." }
                );

            var user = await _userManager.FindByEmailAsync(request.Email);
            if (user == null)
                return IdentityResult.Failed(new IdentityError { Description = "User not found." });

            // Update user properties based on request
            if (!string.IsNullOrWhiteSpace(request.FirstName))
                user.FirstName = request.FirstName;
            if (!string.IsNullOrWhiteSpace(request.LastName))
                user.LastName = request.LastName;
            if (!string.IsNullOrWhiteSpace(request.DateOfBirth))
                if (DateTime.TryParse(request.DateOfBirth, out var parsedDateOfBirth))
                {
                    user.DateOfBirth = parsedDateOfBirth;
                }
                else
                {
                    throw new ArgumentException("Invalid DateOfBirth format.");
                }
            if (!string.IsNullOrWhiteSpace(request.ProfileImageUrl))
                user.ProfileImageUrl = request.ProfileImageUrl;
            if (!string.IsNullOrWhiteSpace(request.Gender))
                user.Gender = request.Gender;
            if (!string.IsNullOrWhiteSpace(request.PhoneNumber))
                user.PhoneNumber = request.PhoneNumber;
            return await _userManager.UpdateAsync(user);
        }
    }

    public async Task<IdentityResult> EditUserProfile(EditUserProfile request, string userId)
    {
        var validationResult = UserRequestValidator.ValidateEditUserProfileRequest(request);
        if (!validationResult.Succeeded)
            return validationResult;

        // Check if email is null or empty before calling FindByEmailAsync
        if (string.IsNullOrWhiteSpace(request.Email))
            return IdentityResult.Failed(new IdentityError { Description = "Email is required." });

        var user = await _userManager.FindByIdAsync(userId);
        if (user == null)
            return IdentityResult.Failed(new IdentityError { Description = "User not found." });
        if (!string.IsNullOrWhiteSpace(request.Email) && request.Email != user.Email)
        {
            if (user.GoogleEmail == user.Email)
                user.GoogleEmail = request.Email; // Update Google email to match the new email
            if (user.UserName == user.Email)
                user.UserName = request.Email; // Update username to match the new email

            user.Email = request.Email;
            user.NormalizedEmail = request.Email.ToUpper(); // Ensure normalization
            user.EmailConfirmed = false; // Set to false if email is changed
        }
        // Update user properties based on request
        if (!string.IsNullOrWhiteSpace(request.FirstName))
            user.FirstName = request.FirstName;
        if (!string.IsNullOrWhiteSpace(request.LastName))
            user.LastName = request.LastName;
        if (!string.IsNullOrWhiteSpace(request.ProfileImageUrl))
            user.ProfileImageUrl = request.ProfileImageUrl;
        if (!string.IsNullOrWhiteSpace(request.DateOfBirth))
            user.DateOfBirth = DateTime.TryParse(request.DateOfBirth, out var parsedDateOfBirth)
                ? parsedDateOfBirth
                : null;
        if (!string.IsNullOrWhiteSpace(request.Gender))
            user.Gender = request.Gender;
        if (!string.IsNullOrWhiteSpace(request.PhoneNumber))
            user.PhoneNumber = request.PhoneNumber;
        if (!string.IsNullOrWhiteSpace(request.Country))
            user.Country = request.Country;
        if (!string.IsNullOrWhiteSpace(request.Language))
            user.Language = request.Language;
        if (!string.IsNullOrWhiteSpace(request.ChatId))
            user.ChatId = request.ChatId;
        user.DarkModeOn = request.IsDarkModeOn;
        // Handle RememberMe
        user.RememberMe = request.RememberMe;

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

    public async Task<User?> GetUserByEmail(string userId)
    {
        var user = await _userRepository.GetUserByEmail(userId);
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

    public Task DeleteUser(string email)
    {
        return _userRepository.DeleteUserAsync(email);
    }

    public async Task<object> GetAllUserDtosWithRoles(
        int pageNumber,
        int pageSize,
        string? roleFilter,
        string? searchTerm
    )
    {
        var (users, totalCount, userRoles) = await _userRepository.GetAllUsersWithRoles(
            pageNumber,
            pageSize,
            roleFilter,
            searchTerm
        );

        var userDtos = users
            .Select(user =>
            {
                var roles = userRoles.ContainsKey(user.Id)
                    ? userRoles[user.Id]
                    : new List<string>();
                return UserListResponse.MapToDto(user, roles);
            })
            .ToList();

        return new { TotalUsers = totalCount, Users = userDtos };
    }
}
