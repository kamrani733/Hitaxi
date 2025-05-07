using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class UserListResponse
    {
        public string Id { get; set; } = string.Empty;
        public bool? IsCustomerService { get; set; } = false;

        public string? ChatId { get; set; }

        public string UserName { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string FullName { get; set; } = string.Empty;

        public string? ProfileImageUrl { get; set; }

        public DateTime? DateOfBirth { get; internal set; }

        public string? Gender { get; internal set; }

        public string? PhoneNumber { get; internal set; }

        public string? Country { get; internal set; }

        public string? Language { get; internal set; }

        public bool RememberMe { get; set; } = false;

        public bool IsDarkModeOn { get; set; } = false;

        public bool? IsDriver { get; set; } = false;

        public static UserListResponse MapToDto(User user, List<string>? roles = null)
        {
            roles ??= new List<string>();

            return new UserListResponse
            {
                Id = user.Id,
                UserName = user.UserName ?? "",
                Email = user.Email ?? "",
                FullName = user.FirstName + " " + user.LastName,
                ProfileImageUrl = user.ProfileImageUrl,
                PhoneNumber = user.PhoneNumber ?? "",
                Gender = user.Gender ?? "",
                DateOfBirth = user.DateOfBirth,
                Language = user.Language ?? "",
                Country = user.Country ?? "",
                RememberMe = user.RememberMe,
                IsDarkModeOn = user.DarkModeOn ?? false,
                ChatId = user.ChatId ?? "",
                IsDriver = roles.Contains("Driver"),
                IsCustomerService = roles.Contains("CustomerService"),
            };
        }
    }
}
