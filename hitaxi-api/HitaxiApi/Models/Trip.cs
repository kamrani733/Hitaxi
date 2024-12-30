using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
  public enum TripStatus
{
    NotStarted,
    InProgress,
    Completed,
    Canceled
}
    public class Trip
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        public TripStatus Status { get; set; } = TripStatus.NotStarted;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime StartedAt { get; set; } = DateTime.UtcNow;

        public DateTime? DeletedAt { get; set; }
        public DateTime? FinshedAt { get; set; }

        [Required(ErrorMessage = "Distance is required.")]
        public required decimal  Distance { get; set; }

        [Column(TypeName = "decimal(18, 2)")]
        public required decimal TotalCost { get; set; }


        [Required(ErrorMessage = "FinalCost is required.")]
        public required decimal FinalCost { get; set; }

        [Required(ErrorMessage = "Tip is required.")]
        public required decimal Tip { get; set; }

        public DateTime? UpdatedAt { get; set; }

        [Required(ErrorMessage = "Car is required.")]
        public virtual Car Car { get; set; } = null!;

        // Addresses
        public required string DropOffId { get; set; } // Foreign key for one participant (e.g., initiator)

        [ForeignKey(nameof(DropOffId))]
        public virtual Address DropOffAddress { get; set; } = null!;

        public required string PickupId { get; set; } // Foreign key for one participant (e.g., initiator)

        [ForeignKey(nameof(PickupId))]
        public virtual Address PickupAddress { get; set; } = null!;

        // Users
        public required string UserId { get; set; } // Foreign key for one participant (e.g., initiator)

        [ForeignKey(nameof(UserId))]
        public virtual User User { get; set; } = null!; // Navigation property for one participant

        public required string DriverId { get; set; } // Foreign key for the other participant (e.g., responder)

        [ForeignKey(nameof(DriverId))]
        public virtual User Driver { get; set; } = null!; // Navigation property for the other participant
    }
}
