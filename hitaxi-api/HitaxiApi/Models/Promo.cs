using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
  public enum DiscountType
  {
    General,
    Refferal,
    
  }

  public enum PromoStatus
{
    Active,
    Inactive,
    Expired
}
    public class Promo
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime StartAt { get; set; } = DateTime.UtcNow;
        public DateTime? DeletedAt { get; set; }
        public DateTime? EndAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
        public PromoStatus status { get; set; } = PromoStatus.Active;

        public string? RecurrencePattern { get; set; } // A pattern for recurring promos (e.g., "Weekly")
        public int UsageCount { get; set; } = 0; // Track how many times it has been used
        public bool IsRecurring { get; set; } = false;  // Flag for recurring promotions

        public required string Code { get; set; }
        
        public virtual DiscountType DiscountType { get; set; }

        public decimal  MaxUsage { get; set; }

       
    }
}
