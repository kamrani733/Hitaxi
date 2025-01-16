using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class Location
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required]
        public string UserId { get; set; } = string.Empty;

        [ForeignKey("UserId")]
        public User User { get; set; } = null!;
        
        public string? TripId { get; set; } = null;

        [ForeignKey("TripId")]
        public Trip? Trip { get; set; } // Make this nullable


        [Required]
        public string Lng { get; set; } = string.Empty;

        [Required]
        public string Lat { get; set; } = string.Empty;

        public DateTime? LastUpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
