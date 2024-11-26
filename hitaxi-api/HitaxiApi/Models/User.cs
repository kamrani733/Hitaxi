using Microsoft.AspNetCore.Identity;
using System.Reflection.Metadata;
using System.Runtime.InteropServices;

namespace HitaxiApi.Models
{
    public class User : IdentityUser
    {
        public override string? Email { get; set; }

        // Google authentication details
        public string? GoogleId { get; set; }
        public string? GoogleEmail { get; set; }

        // Telegram authentication details
        public long? TelegramId { get; set; }
        public string? TelegramUsername { get; set; }

        // Additional profile details
        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public string? ProfileImageUrl { get; set; }
        public string? DateOfBirth { get; internal set; }
        public string? Gender { get; internal set; }
        public string? Language { get; internal set; }
        public string? Country { get; internal set; }
        public bool? DarkModeOn { get; internal set; }

        public virtual IEnumerable<Address> Addresses { get; set; } = new List<Address>();
        public virtual Security? Security { get; set; }
        public virtual Notification? Notification { get; set; }
    }
}
