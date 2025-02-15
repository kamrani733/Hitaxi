using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Repositories;
using HitaxiApi.Validators;

namespace HitaxiApi.Services
{
    public class StripeService : IStripeService
    {
        private readonly IPromoRepository _promoRepository;

        public StripeService(IPromoRepository promoRepository, PromoValidator promoValidator)
        {
            _promoRepository = promoRepository;
        }

        public Task<StripeCustomer?> CreateStripeCustomer(string userId)
        {
            throw new NotImplementedException();
        }

        public Task<StripeCustomer?> GetStripeCustomer(string userId)
        {
            throw new NotImplementedException();
        }
    }
}
