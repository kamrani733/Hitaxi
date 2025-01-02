using System.Security.Claims;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using Microsoft.AspNetCore.Identity;

public interface IUserService
{
    Task<IdentityResult> UpdateUserProfile(UpdateUserRequest request);
    Task<IdentityResult> EditUserProfile(EditUserProfile request);
    Task<IdentityResult> ResetPassword(ResetPasswordRequest request, ClaimsPrincipal user);
    Task<string> GetUserIdFromTokenAsync(ClaimsPrincipal user);
    Task<bool> UpdateHeartbeat(ClaimsPrincipal user);
}
