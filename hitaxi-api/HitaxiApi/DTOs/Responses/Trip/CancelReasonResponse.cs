using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class CancelReasonResponse
    {
        public string Id { get; set; } = string.Empty; // New field for UserSavedAddress ID
        public CancelReason CancelReason { get; set; } = new CancelReason(); // Owned complex type
        public required string TripId { get; set; }

        public string? Others { get; set; }
        public static CancelReasonResponse MapToDto(CancelTrip cancelTrip)
        {
            return new CancelReasonResponse
            {
                Id = cancelTrip.Id, 
                Others = cancelTrip.Others,
                CancelReason = cancelTrip.CancelReason,
                TripId = cancelTrip.TripId,
            };
        }
    }
}
