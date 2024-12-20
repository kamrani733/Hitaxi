using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
  public class Address
  {
    [Key]
    public string Gu_ID { get; set; } = Guid.NewGuid().ToString();

    [Required]
    public required string PlaceId { get; set; } // Already required, no need for `string?`

    public required string AddressDetail { get; set; }

    public required string AddressName { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime? DeletedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }


    [Required]
    [LatitudeLongitude]
    public string Lat { get; set; } = string.Empty;

    [Required]
    [LatitudeLongitude]
    public string Lng { get; set; } = string.Empty;

    public bool IsSaved { get; set; }

    public bool IsRecentSearch { get; set; }

    public bool IsUsedInTrip { get; set; }

    // Foreign Key
    [Required]
    public required string UserId { get; set; }

    [ForeignKey(nameof(UserId))]
    public required virtual User User { get; set; }
  }
}
