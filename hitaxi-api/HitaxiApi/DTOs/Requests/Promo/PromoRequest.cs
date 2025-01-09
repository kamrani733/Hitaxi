using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Requests
{
    public class PromoRequest
    {
        public required DateTime StartAt { get; set; }
        public required DateTime? ExpireAt { get; set; }
        public required string Code { get; set; }
        public int UsageCount { get; set; } = 1;
        public virtual DiscountType DiscountType { get; set; } = DiscountType.General;

        public decimal MaxUsage { get; set; } = 1;

        public decimal OffPercentage { get; set; } = 1;

        public PromoStatus Status { get; set; } = PromoStatus.Active;
    }
}
