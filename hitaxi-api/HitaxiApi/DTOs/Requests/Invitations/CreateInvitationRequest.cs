using HitaxiApi.Models; // Import the namespace where your enums are defined

namespace HitaxiApi.DTOs.Requests
{
    public class CreateInvitationRequest
    {
        public InvitedFriendInfo InvitedFriend { get; set; } = new InvitedFriendInfo();
        public InviteMethod InviteMethod { get; set; } = InviteMethod.Telegram;
        public bool IsAccepted { get; set; } = false;
    }
}
