using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Requests
{
    public class CancelTripRequest
    {
        public CancelReason CancelReason { get; set; } = new CancelReason(); // Owned complex type

        public string? Others { get; set; }

    }
}
