namespace HitaxiApi.DTOs.Requests
{
    public class VerifyEmailRequest
    {
        public required string Email { get; set; }
    }

    public class SendVerificationEmailRequest
    {
        public required string Email { get; set; }
    }

    public class VerifyEmailResponse
    {
        public required string Message { get; set; }
    }

    public class EmailVerificationStatusResponse
    {
        public bool IsEmailVerified { get; set; }
    }

    public class SendEmailRequest
    {
        public required string To { get; set; }
        public required string Subject { get; set; }
        public required string Body { get; set; }
    }
}
