using System.Drawing.Printing;
using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Requests
{
    public class PromoResponse
    {
        public required string Id { get; set; }
        public required DateTime? ExpireAt { get; set; }
        public required string Code { get; set; }

        public virtual DiscountType DiscountType { get; set; } = DiscountType.General;

        public int UsageCount { get; set; } = 0; // Track how many times it has been used

        public decimal MaxUsage { get; set; } = 1;

        public required string UserId = null!;
        public PromoStatus Status { get; set; } = PromoStatus.Active;

        public required decimal OffPercentage { get; set; } = 15;
        public static PromoResponse MapToDto(UserPromo userPromo)
        {
            if (userPromo == null)
                throw new ArgumentNullException(nameof(userPromo), "UserPromo cannot be null.");

                return new PromoResponse
                {
                    Id = userPromo.Promo?.Id ?? string.Empty,
                    Status = userPromo.Promo?.Status ?? PromoStatus.Active,  // Set default if null
                    MaxUsage = userPromo.Promo?.MaxUsage ?? 1,
                    UsageCount = userPromo.Promo?.UsageCount ?? 0,
                    UserId = userPromo.UserId ?? string.Empty,
                    DiscountType = userPromo.Promo?.DiscountType ?? DiscountType.General,
                    Code = userPromo.Promo?.Code ?? string.Empty,
                    ExpireAt = userPromo.Promo?.ExpireAt,  // Or another default
                    OffPercentage = userPromo.Promo?.OffPercentage ?? 15
                };

        }
    }
}
