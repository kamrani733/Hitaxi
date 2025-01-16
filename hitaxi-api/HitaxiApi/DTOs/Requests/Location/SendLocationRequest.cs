using HitaxiApi.Models; // Import the namespace where your enums are defined

namespace HitaxiApi.DTOs.Requests
{
    public class SendLocationRequest
    {

        public required string lat { get; set; } = string.Empty;

        public string? tripId { get; set; } = string.Empty;
        public required string lng { get; set; } = string.Empty;
    }
}
