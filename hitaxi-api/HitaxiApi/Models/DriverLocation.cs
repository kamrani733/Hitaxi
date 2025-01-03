using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class DriverLocation
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required]
        public string DriverId { get; set; } = string.Empty;

        [ForeignKey("DriverId")]
        public DriverProfile Driver { get; set; } = null!;

        [Required]
        public string Lng { get; set; } = string.Empty;

        [Required]
        public string Lat { get; set; } = string.Empty;

        public DateTime? LastUpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
