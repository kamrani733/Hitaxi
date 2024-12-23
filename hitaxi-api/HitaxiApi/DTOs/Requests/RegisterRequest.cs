namespace HitaxiApi.DTOs.Auth
{
    public class RegisterRequest
    {
        public required string Email { get; set; }

        public required string Password { get; set; }

        public bool IsDriver { get; set; } = false;

        public bool IsSupervisor { get; set; } = false;

    }

}
