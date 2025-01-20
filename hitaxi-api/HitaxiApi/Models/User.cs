// User.cs
using HitaxiApi.Helper;
using Microsoft.AspNetCore.Identity;

namespace HitaxiApi.Models
{
    public class NotifKey
    {
        public string? p256dh { get; set; }
        public string? auth { get; set; }
        public string? url { get; set; }
    }

    public class User : IdentityUser
    {
        public ICollection<RefreshToken> RefreshTokens { get; set; } = new List<RefreshToken>();

        public NotifKey NotifKey { get; set; } = new NotifKey(); // Owned complex type

        public override string? Email { get; set; }

        public bool RememberMe { get; set; } = false;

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
        
        public DateTime JoinedAt { get; set; }  = DateTime.UtcNow;

        public DateTime LastActiveAt { get; set; } = DateTime.UtcNow; // Default value

        public virtual NotificationSetting? NotificationSetting { get; set; }

        public virtual DriverProfile? DriverProfile { get; set; }

        // Address and payment details
        public virtual IEnumerable<Address>? Addresses { get; set; } = new List<Address>();
        public virtual IEnumerable<PaymentMethod>? PaymentMethods { get; set; } =
            new List<PaymentMethod>();

        // Conversation
        public virtual IEnumerable<Conversation> ConversationsAsParticipant1 { get; set; } =
            new List<Conversation>();
        public virtual IEnumerable<Conversation> ConversationsAsParticipant2 { get; set; } =
            new List<Conversation>();

        // User's trips
        public virtual IEnumerable<Trip> TripsAsUser { get; set; } =
            new List<Trip>();
        public virtual IEnumerable<Trip> TripsAsDriver { get; set; } =
            new List<Trip>();

        public bool IsOnline { get; set; } = false; // Default is offline

        //Invites
        public virtual IEnumerable<InviteFriend>? InviteFriends { get; set; } = new List<InviteFriend>();

        //Locations
        public virtual IEnumerable<Location> Locations { get; set; } = new List<Location>();

    }
}
