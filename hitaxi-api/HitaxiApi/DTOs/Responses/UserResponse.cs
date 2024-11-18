using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class UserResponse
    {
        public string Id { get; set; } = string.Empty;

        public string UserName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string FullName { get; set; } = string.Empty;

        public string? ProfileImageUrl {  get; set; }

        public static UserResponse MapToDto(User user)
        {
            return new UserResponse
            {
                Id = user.Id,
                UserName = user.UserName ?? "",
                Email = user.Email ?? "",
                FullName = user.FirstName + " " + user.LastName,
                ProfileImageUrl = user.ProfileImageUrl
            };
        }
    }
}
