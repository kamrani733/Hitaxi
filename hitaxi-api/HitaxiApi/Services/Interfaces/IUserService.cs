using System.Security.Claims;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.AspNetCore.Identity;

public interface IUserService
{

    Task<User?> GetUserById(string userId);
    Task<DriverProfile?> GetProfileByUserId(string userId);
    Task<DriverProfile?> CreateDriverProfile(CreateDirverProfileRequest request, ClaimsPrincipal userPrincipal);
    Task<IdentityResult> UpdateUserProfile(UpdateUserRequest request);
    Task<IdentityResult> EditUserProfile(EditUserProfile request);
    Task<IdentityResult> ResetPassword(ResetPasswordRequest request, ClaimsPrincipal user);
    Task<string> GetUserIdFromTokenAsync(ClaimsPrincipal user);
    Task<bool> UpdateHeartbeat(ClaimsPrincipal user);
    Task<DriverProfile?> EditDriverProfile(CreateDirverProfileRequest request, string profileId);

}

