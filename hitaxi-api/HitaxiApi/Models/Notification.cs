using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class Notification
    {
        public required string NoId { get; set; } // Primary key
        public bool VibrateOn { get; set; }
        public bool SpecialOffersOn { get; set; }
        public bool PromoAndDiscountOn { get; set; }
        public bool PaymnetsOn { get; set; }
        public bool GeneralNotificationOn { get; set; }
        public bool AppUpdatesOn { get; set; }
        public bool NewServiceAvailableOn { get; set; }
        public bool NewTipsAvailableOn { get; set; }
        public bool CashbackOn { get; set; }

        // Foreign key to User
        [Required]
        public required string UserId { get; set; }

        [ForeignKey("UserId")]
        public required virtual User User { get; set; } // Use `set` to allow EF to populate it

    }
}
