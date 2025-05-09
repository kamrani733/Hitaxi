using System.Security.Claims;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Helper;
using HitaxiApi.Models; // Assuming RefreshToken is defined in this namespace
using Microsoft.AspNetCore.Identity;

public interface IUserService
{
    Task<RefreshToken?> GetRefreshToken(string refreshToken);
    Task<IdentityResult> RequestPasswordReset(string email);
    Task<IdentityResult> VerifyPasswordResetCode(string email, string code);
    Task<IdentityResult> RequestForgetPassword(string email);
    Task<string> GenerateRefreshToken(RefreshToken refreshToken);
    Task RemoveRefreshToken(string token);
    Task<User?> GetUserById(string userId);
    Task<DriverProfile?> GetProfileByUserId(string userId);
    Task<DriverProfile?> ActiveTheDriver(string userId);
    Task<string> UploadProfileImageAsync(IFormFile file, ClaimsPrincipal user, string? userId);

    Task<string> UploadDriverLicenseImageAsync(
        IFormFile file,
        ClaimsPrincipal user,
        string? userId
    );
    Task<object> GetAllUserDtosWithRoles(
        int pageNumber,
        int pageSize,
        string? roleFilter,
        string? searchTerm
    );
    Task<string> UploadDriverDocAsync(IFormFile file, ClaimsPrincipal user, string? userId);
    Task DeleteUser(string email);
    Task<DriverProfile?> CreateDriverProfile(
        CreateDirverProfileRequest request,
        ClaimsPrincipal userPrincipal
    );
    Task<User?> GetUserByEmail(string email);
    Task<IdentityResult> UpdateUserProfile(UpdateUserRequest request);
    Task<IdentityResult> EditUserProfile(EditUserProfile request, string userId);
    Task<IdentityResult> ResetPassword(ResetPasswordRequest request, ClaimsPrincipal user);
    Task<string> GetUserIdFromTokenAsync(ClaimsPrincipal user);
    Task<bool> UpdateHeartbeat(ClaimsPrincipal user);
    Task<DriverProfile?> EditDriverSubscription(string userId, DriverSubscription newSubscription);
    Task<DriverProfile?> EditDriverProfile(CreateDirverProfileRequest request, string profileId);
}
