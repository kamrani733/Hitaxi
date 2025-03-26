using HitaxiApi.DTOs.Requests;

namespace HitaxiApi.Services
{
    public interface IEmailService
    {
        void SendEmail(SendEmailRequest request);
        void SendWelcomeEmail(string emailAddress);
        public void SendVerificationEmail(string email, string verificationLink);
    }
}
