using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
  public class UserPromo
  {
    [Key]
    public string Id { get; set; } = Guid.NewGuid().ToString();

    public required string UserId { get; set; }
    [ForeignKey("UserId")]
    public User User { get; set; } = null!;

    public required string PromoId { get; set; }
    [ForeignKey("PromoId")]
    public Promo Promo { get; set; } = null!;

    public DateTime AppliedAt { get; set; } = DateTime.UtcNow;
    public bool IsUsed { get; set; } = false; // Track if the promo was used
  }
}
