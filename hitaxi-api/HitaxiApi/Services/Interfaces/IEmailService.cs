using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

namespace HitaxiApi.Services
{
    public interface IEmailService
    {
        Task SendDailyPromoNotification(Promo promo, string emailAddress);
        Task SendEmailAsync(SendEmailRequest request);
        Task SendWelcomeEmailAsync(string emailAddress);
        Task SendVerificationEmail(string email, string verificationLink);
        Task SendFirstTripPromotionAsync(string emailAddress, Promo promo);
    }
}
