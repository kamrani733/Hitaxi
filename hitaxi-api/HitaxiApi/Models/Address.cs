using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class Address
    {
        public required string GuId { get; set; } // Primary key
        public string Name { get; set; }

        public string PlaceId { get; set; }

        public string Detail { get; set; }
        public string Lat { get; set; }
        public string Lng { get; set; }

        public required DateTime CreatedAt { get; set; } = DateTime.UtcNow; // Defaults to now

        [Required]
        public required string UserId { get; set; }

        [ForeignKey("UserId")]
        public required virtual User User { get; set; } // Use `set` to allow EF to populate it

    }
}
