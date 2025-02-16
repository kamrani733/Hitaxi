namespace HitaxiApi.DTOs.Requests
{
    public class BuySubscriptionRequest
    {
        public required string PriceId { get; set; }

        public required string Email { get; set; }
    }
}
