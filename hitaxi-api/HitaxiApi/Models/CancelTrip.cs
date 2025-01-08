using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
  public class CancelReason
  {
    public bool WaitingLong { get; set; } = false;
    public bool UnableContactDriver { get; set; } = false;
    public bool DriverDeniedGoDestination { get; set; } = false;
    public bool DriverDeniedPickup { get; set; } = false;
    public bool PriceNotReasonable { get; set; } = false;
  }

  public class CancelTrip
  {
    [Key]
    public string Id { get; set; } = Guid.NewGuid().ToString();

    public required string TripId { get; set; }

    [ForeignKey("TripId")]
    public Trip Trip { get; set; } = null!;
    
    // Updated to support multiple cancel reasons
    public CancelReason CancelReason { get; set; } = new CancelReason(); // Owned complex type
    
    public DateTime CreatedAt { get; set; }
    
    public string? Others { get; set; }
  }
}
