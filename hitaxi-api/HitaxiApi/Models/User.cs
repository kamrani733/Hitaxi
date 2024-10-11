using Microsoft.AspNetCore.Identity;
using System.Reflection.Metadata;

namespace HitaxiApi.Models
{


    public class User : IdentityUser
    {
        // Google authentication details
        public string? GoogleId { get; set; }
        public string? GoogleEmail { get; set; }

        // Telegram authentication details
        public string? TelegramId { get; set; }
        public string? TelegramUsername { get; set; }

        // Additional profile details
        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public string? ProfileImageUrl { get; set; }

    }
}
