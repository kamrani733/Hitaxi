using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class TripQuestResponse
    {
        public string Id { get; set; } = string.Empty; // New field for UserSavedAddress ID
        public TripStatus Status { get; set; } = TripStatus.Pending;
        public DateTime? StartedAt { get; set; }
        public DateTime? FinshedAt { get; set; }
        public required decimal Distance { get; set; }
        public decimal? TotalCost { get; set; }
        public decimal? Tip { get; set; }
        public required string UserId { get; set; } // Foreign key for one participant (e.g., initiator)
        public required string DriverId { get; set; } // Foreign key for the other participant (e.g., responder)

        public string? CarId { get; set; }
        public decimal? FinalCost { get; set; }
        public required string PickupId { get; set; } // Foreign key for one participant (e.g., initiator)
        public required string fullName { get; set; } // Foreign key for one participant (e.g., initiator)
        public required string userImgUrl { get; set; } // Foreign key for one participant (e.g., initiator)

        public required string DropOffId { get; set; } // Foreign key for one participant (e.g., initiator)
        public List<string> Promos { get; set; } = new List<string>();

        public static TripQuestResponse MapToDto(Trip trip)
        {
            return new TripQuestResponse
            {
                Id = trip.Id, // Map UserSavedAddress ID
                DropOffId = trip.DropOffId,
                PickupId = trip.PickupId,
                CarId = trip.Car != null ? trip.Car.Id : "",
                DriverId = trip.DriverId ?? string.Empty,
                UserId = trip.UserId,
                FinalCost = trip.FinalCost,
                TotalCost = trip.TotalCost,
                Status = trip.Status,
                Tip = trip.Tip,
                Distance = trip.Distance,
                StartedAt = trip.StartedAt,
                FinshedAt = trip.FinshedAt,
                fullName =
                    trip.User?.FirstName
                    ?? string.Empty + " " + trip.User?.LastName
                    ?? string.Empty,
                userImgUrl = trip.User?.ProfileImageUrl ?? string.Empty,
            };
        }
    }
}
