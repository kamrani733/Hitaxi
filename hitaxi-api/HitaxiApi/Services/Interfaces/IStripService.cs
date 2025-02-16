using HitaxiApi.Models; // Assuming RefreshToken is defined in this namespace

public interface IStripeService
{
    Task<StripeCustomer?> CreateStripeCustomer(StripeCustomer customerInfo);
    public Task<string?> GetCustomerIdByEmail(string email);
}
