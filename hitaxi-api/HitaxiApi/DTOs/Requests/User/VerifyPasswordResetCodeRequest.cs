using System.ComponentModel.DataAnnotations;

namespace HitaxiApi.DTOs.Auth
{
    public class VerifyPasswordResetCodeRequest
    {
        [Required]
        [StringLength(4, MinimumLength = 4, ErrorMessage = "Code must be 6 digits.")]
        public required string Code { get; set; }

        public string? Email { get; set; }
    }
}
