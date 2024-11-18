using System.ComponentModel.DataAnnotations;

namespace HitaxiApi.DTOs.Requests
{
    public class GoogleAuthRequest
    {
        [Required]
        public string AccessToken { get; set; } = string.Empty;
    }
}
