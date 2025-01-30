using System.Net;
using System.Net.Mail;
using Org.BouncyCastle.OpenSsl;

namespace HitaxiApi.Helper
{
  public interface IEmailSender
  {
    Task SendEmailAsync(string email, string subject, string message);
  }

  public class EmailSender : IEmailSender
  {
    public Task SendEmailAsync(string email, string subject, string message)
    {

      var mail = ""

      var client = new SmtpClient("smtp.gmail.com", 587)
      {
        EnableSsl = true,
        Credentials = new NetworkCredential(mail, pw)
      };

      return client.SendMailAsync(
        new MailMessage(from: mail,
                        to: email,
                        subject,
                        message));
    }
  }
}
