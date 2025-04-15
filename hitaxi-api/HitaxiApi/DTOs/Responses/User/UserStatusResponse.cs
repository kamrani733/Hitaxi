namespace HitaxiApi.DTOs.Responses
{
    public class UserStatusResponse
    {
        public bool IsOnline { get; set; }
        public DateTime? LastActiveAt { get; set; }
    }
}
