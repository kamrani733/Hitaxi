using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Requests
{
    public class EditTripRequest
    {
        public TripStatus Status { get; set; } = TripStatus.Pending;
        public decimal? TotalCost { get; set; }
        public decimal? Tip { get; set; }
        public decimal? FinalCost { get; set; }
        public Promo? Promo { get; set; }

        public string? DriverId { get; set; }


    }
}
