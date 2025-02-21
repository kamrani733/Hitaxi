using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class UserProfileResponse
    {
        public string Id { get; set; } = string.Empty;

        public string UserName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string FullName { get; set; } = string.Empty;

        public string? ProfileImageUrl { get; set; }

        public string? PhoneNumber { get; internal set; }

        public static UserProfileResponse MapToDto(User user)
        {
            return new UserProfileResponse
            {
                Id = user.Id,
                UserName = user.UserName ?? "",
                Email = user.Email ?? "",
                FullName = user.FirstName + " " + user.LastName,
                ProfileImageUrl = user.ProfileImageUrl,
                PhoneNumber = user.PhoneNumber ?? "",
            };
        }
    }
}
