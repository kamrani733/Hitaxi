using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class NotificationSetting
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required(ErrorMessage = "UserId is required.")]
        public string UserId { get; set; } = string.Empty;

        [ForeignKey(nameof(UserId))]
        public virtual User User { get; set; } = null!;

        // Notification preferences
        public bool IsGeneralNotificationOn { get; set; } = true;
        public bool IsSpecialOffersOn { get; set; } = true;
        public bool IsPromosAndDiscountsOn { get; set; } = true;
        public bool IsPaymentOn { get; set; } = true;
        public bool IsCashbackOn { get; set; } = true;
        public bool IsAppUpdateOn { get; set; } = true;
        public bool IsNewServiceAvailableOn { get; set; } = true;
        public bool IsNewTipsAvailableOn { get; set; } = true;

        // Timestamp to track updates
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
