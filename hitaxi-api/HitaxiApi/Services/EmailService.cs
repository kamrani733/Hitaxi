using HitaxiApi.DTOs.Requests;
using HitaxiApi.Services;
using MailKit.Net.Smtp;
using Microsoft.Extensions.Configuration;
using MimeKit;

public class EmailService : IEmailService
{
    private readonly IConfiguration _configuration;

    public EmailService(IConfiguration configuration)
    {
        _configuration = configuration;
    }

    public void SendEmail(SendEmailRequest request)
    {
        var smtpSettings = _configuration.GetSection("Smtp");

        var email = new MimeMessage();
        email.From.Add(MailboxAddress.Parse(_configuration.GetValue<string>("Email")));
        email.To.Add(MailboxAddress.Parse(request.To));
        email.Subject = request.Subject;
        email.Body = new TextPart(MimeKit.Text.TextFormat.Html) { Text = request.Body };

        using (var smtpClient = new SmtpClient())
        {
            var host = smtpSettings["Host"] ?? throw new ArgumentNullException("Host");
            var port = smtpSettings["Port"] ?? throw new ArgumentNullException("Port");
            var useSSL = smtpSettings["UseSSL"] ?? throw new ArgumentNullException("UseSSL");

            smtpClient.Connect(host, int.Parse(port), bool.Parse(useSSL));
            smtpClient.Authenticate(smtpSettings["Username"], smtpSettings["Password"]);
            smtpClient.Send(email);
            smtpClient.Disconnect(true);
        }
    }

    public void SendWelcomeEmail(string emailAddress)
    {
        var subject = "Welcome to HiTaxi!";
        var body =
            $@"
            <h1>Welcome to HiTaxi!</h1>
            <p>Thank you for joining HiTaxi. We wish you the best trips and a seamless experience with our service.</p>
            <p>If you have any questions, feel free to reach out to our support team.</p>
            <p>Best regards,<br>The HiTaxi Team</p>";

        var emailRequest = new SendEmailRequest
        {
            To = emailAddress,
            Subject = subject,
            Body = body,
        };
        Console.WriteLine($"Registered User Email: **********************: {emailRequest}");

        SendEmail(emailRequest);
    }
}
