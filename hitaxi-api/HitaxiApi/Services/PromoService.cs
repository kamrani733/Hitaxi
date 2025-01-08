using HitaxiApi.Models;
using HitaxiApi.Repositories;
using HitaxiApi.DTOs.Requests;

namespace HitaxiApi.Services
{
    public class PromoService : IPromoService
    {
        private readonly IPromoRepository _promoRepository;

        public PromoService(IPromoRepository promoRepository)
        {
            _promoRepository = promoRepository;
        }

        public async Task<Promo?> GetPromoByIdAsync(string promoId)
        {
            return await _promoRepository.GetByIdAsync(promoId);
        }
        public async Task<List<UserPromo>?> GetUserPromosAsync(string userId)
        {
            return await _promoRepository.GetAllByUserIdAsync(userId);
        }

        public async Task<UserPromo?> CreatePromoAsync(PromoRequest request, string userId)
        {
            var UsageCount = 1;
            var promo = new Promo
            {
                ExpireAt = request.ExpireAt,
                Code = request.Code,
                CreatedAt = DateTime.UtcNow,
                Status = request.Status,
                UsageCount = UsageCount,
                DiscountType = request.DiscountType,
                MaxUsage = request.MaxUsage,
                OffPercentage = request.OffPercentage,
            };
            var createdPromo = await _promoRepository.CreatePromoAsync(promo);

            if (createdPromo == null)
                return null;

            var userPromo = new UserPromo
            {
                UserId = userId,
                PromoId = createdPromo.Id,
                IsUsed = false
            };

            var craetedUserPromo = await _promoRepository.CreateUserPromoAsync(userPromo);
            return craetedUserPromo;
        }
        
        public async Task<UserPromo?> UpdatePromoAsync(PromoRequest request, string promoId)
        {
            // Retrieve the Promo by ID
            var existingPromo = await _promoRepository.GetByIdAsync(promoId);
            if (existingPromo == null)
                return null;

            // Update the Promo properties
            existingPromo.ExpireAt = request.ExpireAt;
            existingPromo.Code = request.Code;
            existingPromo.Status = request.Status;
            existingPromo.DiscountType = request.DiscountType;
            existingPromo.MaxUsage = request.MaxUsage;
            existingPromo.UpdatedAt = DateTime.UtcNow;
            existingPromo.OffPercentage = request.OffPercentage;

            // Save the updated Promo
            var updatedPromo = await _promoRepository.UpdatePromoAsync(existingPromo);

            // Retrieve the associated UserPromo
            var userPromo = await _promoRepository.GetUserPromoByPromoIdAsync(updatedPromo.Id);
            if (userPromo == null)
            {
                return null;  // Or handle the null case accordingly
            }
            return userPromo;
        }

        public async Task<bool> DeletePromoAsync(string promoId)
        {
            return await _promoRepository.DeleteAsync(promoId);
        }

    }
}
