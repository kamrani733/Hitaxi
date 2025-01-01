using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Requests
{
    public class CreateTripRequest
    {
        public TripStatus Status { get; set; } = TripStatus.NotStarted;
        public DateTime? StartedAt { get; set; }
        public DateTime? FinshedAt { get; set; }

        public required decimal  Distance { get; set; }
        public decimal? TotalCost { get; set; }
        public decimal? Tip { get; set; }
        public required string DropOffId { get; set; } // Foreign key for one participant (e.g., initiator)
        public required string DriverId { get; set; } // Foreign key for the other participant (e.g., responder)
        public required string PickupId { get; set; } // Foreign key for one participant (e.g., initiator)
        public decimal? FinalCost { get; set; }

    }
}
