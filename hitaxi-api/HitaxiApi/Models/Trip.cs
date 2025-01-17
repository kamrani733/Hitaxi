using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public enum TripStatus
    {
        Pending,
        SearchingForDriver,
        NotFoundDriver,
        InProgress,
        Started,
        Completed,
        Canceled
    }
    public class Trip
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public TripStatus Status { get; set; } = TripStatus.Pending;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? StartedAt { get; set; }
        public DateTime? DeletedAt { get; set; }
        public DateTime? FinshedAt { get; set; }

        public required decimal  Distance { get; set; }
        public decimal? TotalCost { get; set; }
        public decimal? FinalCost { get; set; }
        public decimal? Tip { get; set; }
        public DateTime? UpdatedAt { get; set; }
        public virtual Car? Car { get; set; } = null!;

       // Addresses
        [Required(ErrorMessage = "DropOffId is required.")]
        public required string DropOffId { get; set; } // Foreign key for one participant (e.g., initiator)

        [ForeignKey(nameof(DropOffId))]
        public virtual Address DropOffAddress { get; set; } = null!;
        
        [Required(ErrorMessage = "PickupId is required.")]
        public required string PickupId { get; set; } // Foreign key for one participant (e.g., initiator)

        [ForeignKey(nameof(PickupId))]
        public virtual Address PickupAddress { get; set; } = null!;

        // Users
        public required string UserId { get; set; } // Foreign key for one participant (e.g., initiator)

        [ForeignKey(nameof(UserId))]
        public virtual User User { get; set; } = null!; // Navigation property for one participant

        public bool IsDeleted { get; set; } = false;

        public virtual CancelTrip? CancelTrip { get; set; }

        public string? DriverId { get; set; } 

        [ForeignKey(nameof(DriverId))]
        public virtual User Driver { get; set; } = null!; // Navigation property for the other participant
    
        public virtual UserReview? UserReview { get; set; }
        public virtual DriverReview? DriverReview { get; set; }

    }
}
