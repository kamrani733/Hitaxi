using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    // Enum to define invite methods
    public enum InviteMethod
    {
        Email,
        PhoneNumber,
        Telegram,
        Facebook,
        WhatsApp,
        Other,
    }

    // Class to hold different invite methods
    public class InvitedFriendInfo
    {
        public string? Email { get; set; }
        public string? PhoneNumber { get; set; }
        public string? TelegramId { get; set; }
        public string? FacebookId { get; set; }
        public string? WhatsAppNumber { get; set; }
        public string? OtherMethod { get; set; }
    }

    // Main InviteFriend class
    public class InviteFriend
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        // InvitedFriendInfo object to encapsulate all invitation methods
        public InvitedFriendInfo InvitedFriend { get; set; } = new InvitedFriendInfo();

        // Date and status fields
        public DateTime SentAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }

        [Required(ErrorMessage = "InviterId is required.")]
        public string InviterId { get; set; } = string.Empty;

        [ForeignKey(nameof(InviterId))]
        public virtual User User { get; set; } = null!;
        public string InvitedId { get; set; } = string.Empty;

        // Enum field for the invite method
        [Required]
        public InviteMethod InviteMethod { get; set; }

        // Optional: A status to indicate if the invite was accepted
        public bool IsAccepted { get; set; } = false;

        // Optional: Date of when the invite was accepted (if applicable)
        public DateTime? AcceptedAt { get; set; }
    }
}
