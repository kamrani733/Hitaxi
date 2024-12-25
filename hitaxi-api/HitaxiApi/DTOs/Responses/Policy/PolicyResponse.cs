using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class PolicyResponse
    {
        public string Id { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Text { get; set; } = string.Empty;

        public static PolicyResponse MapToDto(PrivacyPolicy Policy)
        {
            return new PolicyResponse
            {
                Id = Policy.Id,
                Title = Policy.Title ?? "",
                Text = Policy.Text ?? "",
            };
        }
    }
}
