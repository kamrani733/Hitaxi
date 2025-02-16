namespace HitaxiApi.DTOs.Requests
{
    public class CustomPaymentRequest
    {
        public required long Amount { get; set; }

        public required string Email { get; set; }
    }
}
