using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IStripeRepository
{
    Task<StripeCustomer?> CreateStripeCustomer(StripeCustomer customerInfo);
    Task<string?> GetCustomerIdByEmail(string email);
}
