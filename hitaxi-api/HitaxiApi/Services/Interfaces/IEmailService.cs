
using HitaxiApi.DTOs.Requests;

namespace HitaxiApi.Services
{
    public interface IEmailService
    {
        void SendEmail(SendEmailRequest request);
    }
}
