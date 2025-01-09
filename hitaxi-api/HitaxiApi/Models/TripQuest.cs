using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
  public enum QuestStatus {
    Valid,
    NotValid,
  }
  public class TripQuest
  {
    [Key]
    public string Id { get; set; } = Guid.NewGuid().ToString();
    public required QuestStatus QuestStatus { get; set; } = QuestStatus.Valid;

    public required string TripId { get; set; }

    [ForeignKey("TripId")]
    public Trip Trip { get; set; } = null!;

    public required string DriverId { get; set; }
    [ForeignKey("DriverId")]
    public User User { get; set; } = null!;
    public DateTime? UpdatedAt { get; set; }

  }
}
