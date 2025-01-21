using System.Security.Claims;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Helper;
using HitaxiApi.Models;
using Microsoft.AspNetCore.Identity;

public class UserService : IUserService
{
    private readonly UserManager<User> _userManager;
    private readonly ILogger<UserService> _logger;

    private readonly IUserRepository _userRepository;

    public UserService(UserManager<User> userManager, ILogger<UserService> logger,  IUserRepository userRepository)
    {
        _userRepository = userRepository;
        _userManager = userManager;
        _logger = logger;
    }

    public async Task<string> GetUserIdFromTokenAsync(ClaimsPrincipal userPrincipal)
    {
        var user = await _userManager.GetUserAsync(userPrincipal);
        return user?.Id ?? throw new InvalidOperationException("User not found.");
    }
    public async Task RemoveRefreshToken(string token){
        await _userRepository.RemoveRefreshToken(token);
    }

    public async Task<RefreshToken?> GetRefreshToken(string refreshToken){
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

    public async Task<User?> GetUserById(string userId){
        var user = await _userRepository.GetUserById(userId);
        if (user == null)
            return null;
        return user;
    }
    public async Task<bool> UpdateHeartbeat(ClaimsPrincipal userClaims){
        var user = await _userManager.GetUserAsync(userClaims);
        if (user == null)
            return false;
        user.IsOnline = true;
        user.LastActiveAt = DateTime.UtcNow;
        return await _userRepository.UpdateHeartbeat(user);
    }

    public async Task<DriverProfile?> CreateDriverProfile(CreateDirverProfileRequest request, ClaimsPrincipal userPrincipal){
        var user = await _userManager.GetUserAsync(userPrincipal);
        if (user == null)
            return null;
        var driverProfile = new DriverProfile
        {
            DriverSubscription = request.Subscription,
            LicenseNo = request.LicenseNo,
            Status = request.Status,
            Rating = 0,
            UpdatedAt = DateTime.UtcNow,
            UserId = user.Id,
        };    
        return await _userRepository.CreateDriverProfile(driverProfile);
     }
    public async Task<DriverProfile?> EditDriverProfile(CreateDirverProfileRequest request, string profileId)
    {
      return await _userRepository.UpdateAsync(request, profileId);
    }  

    public async Task<DriverProfile?> GetProfileByUserId(string userId)
    {
      return await _userRepository.GetDriverProfileByUserId(userId);
    }  
}
