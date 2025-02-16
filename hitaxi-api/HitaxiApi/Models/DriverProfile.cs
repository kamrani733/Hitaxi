using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public enum DriverStatus
    {
        Active,
        Inactive,
        OffDuty,
    }

    public enum DriverSubscription
    {
        NotSubscribed,
        OneDay, //3.99 $
        ThreeDays, //12.99
        SevenDays, //28.99
        FourteenDays, //54.99
        Monthly, //99.99
    }

    public class DriverProfile
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required]
        public string LicenseNo { get; set; } = string.Empty;

        public DriverSubscription DriverSubscription { get; set; } = DriverSubscription.OneDay;

        public DriverStatus Status { get; set; } = DriverStatus.Active;

        public double NumTrips { get; set; } = 0.0;

        public double Rating { get; set; } = 0.0;

        [Required]
        public string UserId { get; set; } = string.Empty;

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        public DateTime? DeletedAt { get; set; }

        // Navigation Properties
        [ForeignKey("UserId")]
        public virtual User User { get; set; } = null!;

        public virtual IEnumerable<Vehicle> Vehicles { get; set; } = new List<Vehicle>();
    }
}
