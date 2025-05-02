using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IPromoService
{
    Task<Promo?> GetPromoByIdAsync(string promoId);
    Task<List<UserPromo>?> GetUserPromosAsync(string userId);
    Task<UserPromo?> CreatePromoAsync(PromoRequest request, string userId);
    Task<UserPromo?> UpdatePromoAsync(PromoRequest request, string promoId);
    Task<bool> DeletePromoAsync(string promoId);
    Task<Promo?> GeneratePromo(string userId, DiscountType type);
    Task<bool> HasActiveBirthdayPromo(string userId, int year);
}
