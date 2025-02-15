using HitaxiApi.Models; // Assuming RefreshToken is defined in this namespace

public interface IStripeService
{
    Task<StripeCustomer?> GetStripeCustomer(string userId);
    Task<StripeCustomer?> CreateStripeCustomer(string userId);
}
