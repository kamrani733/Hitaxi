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
            if (userPromo == null)
                throw new ArgumentNullException(nameof(userPromo), "UserPromo cannot be null.");

                return new PromoResponse
                {
                    Id = userPromo.PromoId ?? string.Empty, // Ensure no null value is passed
                    Status = userPromo.Promo.Status,
                    MaxUsage = userPromo.Promo.MaxUsage,
                    StartAt = userPromo.Promo.StartAt,
                    UsageCount = userPromo.Promo.UsageCount,
                    UserId = userPromo.UserId ?? string.Empty, // Directly using the UserId
                    DiscountType = userPromo.Promo.DiscountType,
                    Code = userPromo.Promo.Code ?? string.Empty,
                    ExpireAt = userPromo.Promo.ExpireAt,
                };
        }
    }
}
