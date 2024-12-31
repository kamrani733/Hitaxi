using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Requests
{
    public class PromoResponse
    {
        public required string Id { get; set; }

        public required DateTime StartAt { get; set; }
        public required DateTime? ExpireAt { get; set; }
        public required string Code { get; set; }

        public virtual DiscountType DiscountType { get; set; } = DiscountType.General;

        public int UsageCount { get; set; } = 0; // Track how many times it has been used

        public decimal MaxUsage { get; set; } = 1;

        public required string UserId = null!;
        public PromoStatus Status { get; set; } = PromoStatus.Active;
    
    
        public static PromoResponse MapToDto(UserPromo userPromo)
        {
                return new PromoResponse
                {
                    Id = userPromo.Promo.Id,
                    Status = userPromo.Promo.Status,
                    MaxUsage = userPromo.Promo.MaxUsage,
                    StartAt = userPromo.Promo.StartAt,
                    UsageCount = userPromo.Promo.UsageCount,
                    UserId = userPromo.User.Id,
                    DiscountType = userPromo.Promo.DiscountType,
                    Code = userPromo.Promo.Code,
                    ExpireAt = userPromo.Promo.ExpireAt,
                };
        }
    }
}
