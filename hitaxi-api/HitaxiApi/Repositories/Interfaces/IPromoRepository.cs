using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IPromoRepository
{
    Task<Promo?> GetByIdAsync(string promoId);
    Task<Promo> CreatePromoAsync(Promo promo);
    Task<UserPromo?> GetUserPromoByPromoIdAsync(string promoId);
    Task<List<UserPromo>?> GetAllByUserIdAsync(string userId);
    Task<UserPromo> CreateUserPromoAsync(UserPromo userPromo);
    Task<Promo> UpdatePromoAsync(Promo promo);
    Task<bool> DeleteAsync(string promoId);
    Task<bool> HasActiveBirthdayPromo(string userId, int year);
}
