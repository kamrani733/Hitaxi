using HitaxiApi.Models; // Import the namespace where your enums are defined

namespace HitaxiApi.DTOs.Requests
{
    public class CarPriceRequest
    {
        public required string  TripId { get; set; }
    }
}
