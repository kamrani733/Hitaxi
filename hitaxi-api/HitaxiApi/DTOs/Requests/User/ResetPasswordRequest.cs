using System.ComponentModel.DataAnnotations;

namespace HitaxiApi.DTOs.Auth
{
    public class ResetPasswordRequest
    {
        public required string NewPassword { get; set; }

    }
}
