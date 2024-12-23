using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class FAQResponse
    {
        public string Id { get; set; } = string.Empty;
        public string Question { get; set; } = string.Empty;
        public string Answer { get; set; } = string.Empty;
        public string Keyword { get; set; } = string.Empty; // Comma-separated list of keywords for filterin

        public static FAQResponse MapToDto(FAQ FAQ)
        {
            return new FAQResponse
            {
                Id = FAQ.Id,
                Answer = FAQ.Answer ?? "",
                Keyword = FAQ.Keyword ?? "",
                Question = FAQ.Question ?? "",
            };
        }
    }
}
