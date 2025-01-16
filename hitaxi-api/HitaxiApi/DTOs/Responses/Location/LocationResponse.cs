using HitaxiApi.Models; // Import the namespace where your enums are defined

namespace HitaxiApi.DTOs.Requests
{
    public class LocationResponse
    {
        public DateTime? LastUpdatedAt { get; set; }

        public required string Lat { get; set; } = string.Empty;

        public string? tripId { get; set; } = string.Empty;

        public required string Id { get; set; } = string.Empty;

        public required string Lng { get; set; } = string.Empty;
     public static LocationResponse MapToDto(Location location)
        {
            return new LocationResponse
            {
                Id = location.Id,
                Lat = location.Lat,
                Lng = location.Lng,
                tripId = location.TripId,
                LastUpdatedAt = location.LastUpdatedAt,
              
            };
        }
    }
}
