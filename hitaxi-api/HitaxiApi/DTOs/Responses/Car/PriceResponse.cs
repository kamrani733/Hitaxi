using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class PriceResponse
    {

        public required string TripId { get; set; }
        public required decimal Standard { get; set; }
        public required decimal Comfort { get; set; }
        public required decimal Business { get; set; }
        public required decimal Minibus { get; set; }
    }
}
