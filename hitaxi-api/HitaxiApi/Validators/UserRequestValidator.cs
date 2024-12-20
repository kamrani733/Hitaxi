using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using Microsoft.AspNetCore.Identity;

public static class UserRequestValidator
{
    public static IdentityResult ValidateEditUserProfileRequest(EditUserProfile request)
    {
        if (request == null)
            return IdentityResult.Failed(new IdentityError { Description = "Request cannot be null." });

        if (string.IsNullOrWhiteSpace(request.Email))
            return IdentityResult.Failed(new IdentityError { Description = "Email is required." });

        return IdentityResult.Success;
    }

    public static IdentityResult ValidateUpdateUserRequest(UpdateUserRequest request)
    {
        if (request == null)
            return IdentityResult.Failed(new IdentityError { Description = "Request cannot be null." });

        if (string.IsNullOrWhiteSpace(request.Email))
            return IdentityResult.Failed(new IdentityError { Description = "Email is required." });

        return IdentityResult.Success;
    }

    public static IdentityResult ValidateResetPasswordRequest(ResetPasswordRequest request)
    {
        if (request == null)
            return IdentityResult.Failed(new IdentityError { Description = "Request cannot be null." });

        if (string.IsNullOrWhiteSpace(request.NewPassword))
            return IdentityResult.Failed(new IdentityError { Description = "New password is required." });

        return IdentityResult.Success;
    }
}
