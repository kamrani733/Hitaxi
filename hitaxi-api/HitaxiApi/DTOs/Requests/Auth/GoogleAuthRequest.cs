using System.ComponentModel.DataAnnotations;

namespace HitaxiApi.DTOs.Requests
{
    public class GoogleAuthRequest
    {
        [Required]
        public string TokenId { get; set; } = string.Empty;
    }
}
