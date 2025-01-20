using HitaxiApi.Models; // Import the namespace where your enums are defined

namespace HitaxiApi.DTOs.Requests
{
    public class AddCarRequest
    {
        public CarType Type { get; set; } = CarType.Standard;
        public required string  TripId { get; set; }

        public WeatherType WeatherType { get; set; } = WeatherType.Normal;
    }
}
