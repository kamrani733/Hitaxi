using System.ComponentModel.DataAnnotations;

namespace HitaxiApi.Models
{
    public enum DiscountType
    {
        General,
        Referral,
        BirthDay,
        FirstTrip,
        MoreOneTripInADay,
    }

    public enum PromoStatus
    {
        Active,
        Inactive,
        Expired,
    }

    public class Promo
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? DeletedAt { get; set; }
        public required DateTime? ExpireAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
        public PromoStatus Status { get; set; } = PromoStatus.Active;
        public int UsageCount { get; set; } = 0; // Track how many times it has been used
        public required string Code { get; set; }

        public virtual DiscountType DiscountType { get; set; }

        public decimal MaxUsage { get; set; } = 1;

        public required decimal OffPercentage { get; set; } = 15;
    }
}
