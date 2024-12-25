using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public enum NotificationType
    {
        Ride,
        SpecialOffer,
        Promotion,
        General,
        DriverArrival,
        Payment,
        AppUpdate,
        Service,
        Tip,
        Other,
    }

    public enum NotificationStatus
    {
        Pending,
        Delivered,
        Read,
        Dismissed,
    }

    public enum NotificationPriority
    {
        Low,
        Medium,
        High,
        Critical,
    }

    public class Notification
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required(ErrorMessage = "Title is required.")]
        public string Title { get; set; } = string.Empty;

        [Required(ErrorMessage = "Message is required.")]
        public string Message { get; set; } = string.Empty;

        public NotificationType Type { get; set; } = NotificationType.General;
        public NotificationStatus Status { get; set; } = NotificationStatus.Pending;
        public NotificationPriority Priority { get; set; } = NotificationPriority.Medium;

        public DateTime SentAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }
        public DateTime? ExpiryTime { get; set; }

        [Required(ErrorMessage = "UserId is required.")]
        public string UserId { get; set; } = string.Empty;

        [ForeignKey(nameof(UserId))]
        public virtual User User { get; set; } = null!;
    }
}
