using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
  public enum CarType
    {
        Bike,
        Standard,
        Premium,

    }
    public class Car
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required(ErrorMessage = "TripId is required.")]
        public string TripId { get; set; } = string.Empty;

        [ForeignKey(nameof(TripId))]
        public virtual Trip Trip { get; set; } = null!;
        public CarType CarType { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
