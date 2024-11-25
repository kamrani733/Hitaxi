using System.ComponentModel.DataAnnotations;

namespace HitaxiApi.DTOs.Auth
{
    public class ResetPasswordRequest
    {
        [MinLength(8)]
        public required string NewPassword { get; set; }

    }
}
