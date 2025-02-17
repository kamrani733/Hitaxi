using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Repositories;
using HitaxiApi.Validators;

namespace HitaxiApi.Services
{
    public class StripeService : IStripeService
    {
        private readonly IStripeRepository _stripeRepository;

        public StripeService(IStripeRepository stripeRepository)
        {
            _stripeRepository = stripeRepository;
        }

        public async Task<StripeCustomer?> CreateStripeCustomer(StripeCustomer customerInfo)
        {
            return await _stripeRepository.CreateStripeCustomer(customerInfo);
        }

        public async Task<string?> GetCustomerIdByEmail(string email)
        {
            return await _stripeRepository.GetCustomerIdByEmail(email);
        }
    }
}
