using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Repositories;
using HitaxiApi.Validators;

namespace HitaxiApi.Services
{
    public class PromoService : IPromoService
    {
        private readonly IPromoRepository _promoRepository;
        private readonly PromoValidator _promoValidator;

        public PromoService(IPromoRepository promoRepository, PromoValidator promoValidator)
        {
            _promoRepository = promoRepository;
            _promoValidator =
                promoValidator ?? throw new ArgumentNullException(nameof(promoValidator));
        }

        public async Task<Promo?> GetPromoByIdAsync(string promoId)
        {
            return await _promoRepository.GetByIdAsync(promoId);
        }

        public async Task<List<UserPromo>?> GetUserPromosAsync(string userId)
        {
            return await _promoRepository.GetAllByUserIdAsync(userId);
        }

        public async Task<Promo?> GeneratePromo(string userId, DiscountType type)
        {
            var random = new Random();
            var code = random.Next(1000, 9999).ToString();

            int offPercentage = type switch
            {
                DiscountType.BirthDay => 30,
                DiscountType.FirstTrip => 50,
                DiscountType.MoreOneTripInADay => 10,
                _ => 0, // Fallback in case of unexpected enum value
            };
            DateTime expireAt = type switch
            {
                DiscountType.BirthDay => DateTime.UtcNow.AddDays(1), // 7 days for birthday promos
                DiscountType.FirstTrip => DateTime.UtcNow.AddDays(30), // 15 days for first trip promos
                DiscountType.MoreOneTripInADay => DateTime.UtcNow.AddDays(3), // 3 days for multiple trips in a day
                _ => DateTime.UtcNow.AddDays(30), // Default to 30 days
            };
            var promo = new Promo
            {
                ExpireAt = expireAt,
                Code = code,
                CreatedAt = DateTime.UtcNow,
                Status = PromoStatus.Active,
                UsageCount = 1,
                DiscountType = type,
                MaxUsage = 1,
                OffPercentage = offPercentage,
            };

            var createdPromo = await _promoRepository.CreatePromoAsync(promo);
            if (createdPromo == null)
                return null;

            var userPromo = new UserPromo
            {
                UserId = userId,
                PromoId = createdPromo.Id,
                IsUsed = false,
            };

            await _promoRepository.CreateUserPromoAsync(userPromo);
            return createdPromo;
        }

        public async Task<UserPromo?> CreatePromoAsync(PromoRequest request, string userId)
        {
            var validationResult = _promoValidator.ValidatePromoRequest(request);
            if (!validationResult.IsValid)
            {
                throw new ArgumentException("Invalid Promo request.");
            }
            var promo = new Promo
            {
                ExpireAt = request.ExpireAt,
                Code = request.Code,
                CreatedAt = DateTime.UtcNow,
                Status = request.Status,
                UsageCount = request.UsageCount,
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
                IsUsed = false,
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
            var validationResult = _promoValidator.ValidatePromoRequest(request);
            if (!validationResult.IsValid)
            {
                throw new ArgumentException("Invalid Promo request.");
            }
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
                return null; // Or handle the null case accordingly
            }
            return userPromo;
        }

        public async Task<bool> DeletePromoAsync(string promoId)
        {
            return await _promoRepository.DeleteAsync(promoId);
        }

        public async Task<bool> HasActiveBirthdayPromo(string userId, int year)
        {
            return await _promoRepository.HasActiveBirthdayPromo(userId, year);
        }
    }
}
