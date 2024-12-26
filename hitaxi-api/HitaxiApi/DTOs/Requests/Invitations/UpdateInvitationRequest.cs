using HitaxiApi.Models; // Import the namespace where your enums are defined

namespace HitaxiApi.DTOs.Requests
{
    public class UpdateInvitationRequest
    {
        public bool IsAccepted { get; set; } = false;
        public string InvitedId { get; set; } = string.Empty;
    }
}
