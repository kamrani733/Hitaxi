using Microsoft.Extensions.Configuration;
using MimeKit;
using MailKit.Net.Smtp;
using HitaxiApi.Services;
using HitaxiApi.DTOs.Requests;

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
}
