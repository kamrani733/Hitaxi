using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Requests
{
    public class AddPromoToTripRequest
    {
        public required string PromoId { get; set; }

        public required string TripId { get; set; }

        public decimal AppliedAmount { get; set; }

    }
}
