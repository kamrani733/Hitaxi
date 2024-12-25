using HitaxiApi.Models; // Ensure this is imported for Conversation and Message models

namespace HitaxiApi.DTOs.Responses
{
    public class ParticipantResponse
    {
        public string UserName { get; set; } = string.Empty;
        public string FullName { get; set; } = string.Empty;
        public string? ProfileImageUrl { get; set; } = null;

        public static ParticipantResponse MapToDto(User user)
        {
            return new ParticipantResponse
            {
                UserName = user.Id ?? "",
                FullName = $"{user.FirstName} {user.LastName}",
                ProfileImageUrl = user.ProfileImageUrl,
            };
        }
    }
}
