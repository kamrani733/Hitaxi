namespace HitaxiApi.DTOs.Requests
{
    public class CreateFAQRequest
    {
        public string Question { get; set; } = string.Empty;
        public string Answer { get; set; } = string.Empty;
        public string Keyword { get; set; } = string.Empty; // Comma-separated list of keywords for filterin
    }
}
