using HitaxiApi.DTOs.Requests;

namespace HitaxiApi.Services
{
    public interface IEmailService
    {
        Task SendEmailAsync(SendEmailRequest request);
        Task SendWelcomeEmailAsync(string emailAddress);
        Task SendVerificationEmail(string email, string verificationLink);
    }
}
