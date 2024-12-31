using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class CarResponse
    {
        public string Id { get; set; } = string.Empty;
        public required string TripId { get; set; }
        public CarType CarType { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

        public static CarResponse MapToDto(Car Car)
        {
            return new CarResponse
            {
                Id = Car.Id,
                TripId = Car.TripId,
                CarType = Car.CarType,
            };
        }
    }
}
