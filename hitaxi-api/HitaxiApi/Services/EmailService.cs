using System.Text.Encodings.Web;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Services;
using MailKit.Net.Smtp;
using MailKit.Security;
using MimeKit;

public class EmailService : IEmailService
{
    private readonly IConfiguration _configuration;

    public EmailService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public async Task SendEmailAsync(SendEmailRequest request)
    {
        try
        {
            var email = new MimeMessage();
            email.From.Add(MailboxAddress.Parse(_configuration["Email"]));
            email.To.Add(MailboxAddress.Parse(request.To));
            email.Subject = request.Subject;
            email.Body = new TextPart(MimeKit.Text.TextFormat.Html) { Text = request.Body };

            using var smtpClient = new SmtpClient();

            await smtpClient.ConnectAsync(
                _configuration["Smtp:Host"],
                int.Parse(
                    _configuration["Smtp:Port"]
                        ?? throw new ArgumentNullException("Smtp:Port configuration is missing")
                ),
                SecureSocketOptions.StartTls
            );

            await smtpClient.AuthenticateAsync(
                _configuration["Smtp:Username"],
                _configuration["Smtp:Password"]
            );

            await smtpClient.SendAsync(email);
            await smtpClient.DisconnectAsync(true);
        }
        catch (Exception ex)
        {
            throw new Exception(ex.Message, ex);
        }
    }

    public async Task SendVerificationEmail(string email, string verificationLink)
    {
        var encodedLink = HtmlEncoder.Default.Encode(verificationLink);
        var subject = "Verify Your Email";
        var body =
            $@"
        <h2>HiTaxi Email Verification</h2>
        <p>Please click the link below to verify your email address:</p>
        <p><a href='{encodedLink}' style='color: #007bff; text-decoration: none;'>
            Verify Email Address
        </a></p>
        <p>If you didn't request this, please ignore this email.</p>";

        await SendEmailAsync(
            new SendEmailRequest
            {
                To = email,
                Subject = subject,
                Body = body,
            }
        );
    }

    public async Task SendWelcomeEmailAsync(string emailAddress)
    {
        var subject = "Welcome to HiTaxi!";
        var body =
            $@"
            <h1>Welcome to HiTaxi!</h1>
            <p>Thank you for joining HiTaxi. We wish you the best trips and a seamless experience with our service.</p>
            <p>If you have any questions, feel free to reach out to our support team.</p>
            <p>Best regards,<br>The HiTaxi Team</p>";

        await SendEmailAsync(
            new SendEmailRequest
            {
                To = emailAddress,
                Subject = subject,
                Body = body,
            }
        );
    }

    public async Task SendFirstTripPromotionAsync(string emailAddress, Promo promo)
    {
        var subject = "HiTaxi First Trip Promo Code";
        var body =
            $@"
                    <h1>HiTaxi First Trip Promo Code!</h1>
                    <p>Your 50% 💥 Promo Code is: <strong> {promo.Code}</strong></p>
                    <p>This code will expire 📅 in 30 days.</p>";

        await SendEmailAsync(
            new SendEmailRequest
            {
                To = emailAddress,
                Subject = subject,
                Body = body,
            }
        );
    }

    public async Task SendDailyPromoNotification(Promo promo, string emailAddress)
    {
        var subject = "HiTaxi Second Daily Trip Trip Promo Code";
        var body =
            $@"
                    <h1>HiTaxi Second Daily Trip Trip Promo Code!</h1>
                    <p>Congradulation! You had more than one trip with us today!</p> 
                    <p>Your amazing 10% 💥 Promo Code is: <strong> {promo.Code}</strong></p>
                    <p>This code will expire 📅 in 1 days.</p>";

        await SendEmailAsync(
            new SendEmailRequest
            {
                To = emailAddress,
                Subject = subject,
                Body = body,
            }
        );
    }
}
