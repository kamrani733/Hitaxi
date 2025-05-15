using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class TripPromo
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        public required string TripId { get; set; }

        [ForeignKey("TripId")]
        public Trip Trip { get; set; } = null!;

        public required string PromoId { get; set; }

        [ForeignKey("PromoId")]
        public Promo Promo { get; set; } = null!;

        public decimal AppliedAmount { get; set; }

        public DateTime? AppliedAt { get; set; }
    }
}
