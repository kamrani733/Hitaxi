namespace HitaxiApi.DTOs.Auth
{
    public class RegisterRequest
    {
        public string Email { get; set; }

        public string Password { get; set; }

        public bool IsDriver { get; set; } = false;
    }
}
