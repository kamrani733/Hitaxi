using System.ComponentModel.DataAnnotations;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using Microsoft.AspNetCore.Identity;

public static class UserRequestValidator
{
    // Centralized Email Validation
    private static IdentityError? ValidateEmail(string? email)
    {
        if (string.IsNullOrWhiteSpace(email))
            return new IdentityError { Description = "Email is required." };

        if (!new EmailAddressAttribute().IsValid(email))
            return new IdentityError { Description = "Invalid email format." };

        return null;
    }

    public static IdentityResult ValidateEditUserProfileRequest(EditUserProfile request)
    {
        if (request == null)
            return IdentityResult.Failed(
                new IdentityError { Description = "Request cannot be null." }
            );

        var emailError = ValidateEmail(request.Email);
        if (emailError != null)
            return IdentityResult.Failed(emailError);

        return IdentityResult.Success;
    }

    public static IdentityResult ValidateUpdateUserRequest(UpdateUserRequest request)
    {
        if (request == null)
            return IdentityResult.Failed(
                new IdentityError { Description = "Request cannot be null." }
            );

        var emailError = ValidateEmail(request.Email);
        if (emailError != null)
            return IdentityResult.Failed(emailError);

        return IdentityResult.Success;
    }

    private static IdentityError? ValidatePassword(string password)
    {
        if (string.IsNullOrWhiteSpace(password) || password.Length < 8)
            return new IdentityError
            {
                Description = "Password must be at least 8 characters long.",
            };

        if (!password.Any(char.IsUpper))
            return new IdentityError
            {
                Description = "Password must contain at least one uppercase letter.",
            };

        if (!password.Any(char.IsDigit))
            return new IdentityError { Description = "Password must contain at least one digit." };

        return null;
    }

    public static IdentityResult ValidateResetPasswordRequest(ResetPasswordRequest request)
    {
        if (request == null)
            return IdentityResult.Failed(
                new IdentityError { Description = "Request cannot be null." }
            );

        var passwordError = ValidatePassword(request.NewPassword);
        if (passwordError != null)
            return IdentityResult.Failed(passwordError);

        return IdentityResult.Success;
    }
}
