using Newtonsoft.Json;

namespace HitaxiApi.DTOs.Requests
{
    public class TelegramAuthRequest
    {
        public long Id { get; set; }

        public string FirstName { get; set; } = string.Empty;

        public string LastName { get; set; } = string.Empty;

        public string UserName { get; set; } = string.Empty;

        public string LanguageCode { get; set; } = string.Empty;
        
        public bool AllowsWriteToPm { get; set; }

        public string PhotoUrl { get; set; } = string.Empty;

        public string Hash { get; set; } = string.Empty;
    }
}
