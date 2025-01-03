namespace HitaxiApi.DTOs.Requests
{
    public class NotifKeys
    {
        public string? p256dh { get; set; }
        public string? auth { get; set; }
        public string? url { get; set; }
    }

    public class EditUserProfile
    {
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public bool IsDarkModeOn { get; set; } = false;
        public string ProfileImageUrl { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string DateOfBirth { get; set; } = string.Empty;
        public string Gender { get; set; } = string.Empty;
        public string PhoneNumber { get; set; } = string.Empty;
        public string Country { get; set; } = string.Empty;
        public string Language { get; set; } = string.Empty;
        public bool RememberMe { get; set; } = false;

        public NotifKeys NotifKeys { get; set; } = new NotifKeys();
    }
}
