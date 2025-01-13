using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
  
    public class DriverReview
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? DeletedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
        public required int Score { get; set; } = 5;
        public string? Text { get; set; }
        public required string TripId { get; set; }

        [ForeignKey("TripId")]
        public Trip Trip { get; set; } = null!;
        
    }
}
