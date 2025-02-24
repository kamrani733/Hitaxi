using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class TripResponse
    {
        public string? PlateNumber { get; set; }
        public string? CarModel { get; set; }
        public string? DriverName { get; set; }
        public string? DriverProfileImgUrl { get; set; }
        public string Id { get; set; } = string.Empty; // New field for UserSavedAddress ID
        public TripStatus Status { get; set; } = TripStatus.Pending;
        public DateTime? StartedAt { get; set; }
        public DateTime? FinshedAt { get; set; }
        public required decimal Distance { get; set; }
        public decimal? TotalCost { get; set; }
        public decimal? Tip { get; set; }
        public required string UserId { get; set; } // Foreign key for one participant (e.g., initiator)
        public required string DriverId { get; set; } // Foreign key for the other participant (e.g., responder)
        public string? UserProfileImgUrl { get; set; }
        public string? CarId { get; set; }
        public string? UserName { get; set; }
        public decimal? FinalCost { get; set; }
        public required string PickupId { get; set; } // Foreign key for one participant (e.g., initiator)
        public required string DropOffId { get; set; } // Foreign key for one participant (e.g., initiator)
        public List<string> Promos { get; set; } = new List<string>();

        public static TripResponse MapToDto(Trip trip)
        {
            return new TripResponse
            {
                Id = trip.Id,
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
                DriverName =
                    trip.Driver != null
                        ? $"{trip.Driver.FirstName} {trip.Driver.LastName}"
                        : string.Empty,
                // CarModel and PlateNumber will be set after joining the vehicle.
                DriverProfileImgUrl = trip.Driver?.ProfileImageUrl,
            };
        }
    }
}
