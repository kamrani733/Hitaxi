using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class InvitationResponse
    {
        public string Id { get; set; } = string.Empty;
        public InvitedFriendInfo InvitedFriend { get; set; } = new InvitedFriendInfo();
        public InviteMethod InviteMethod { get; set; }
        public bool IsAccepted { get; set; } = false;
        public string InvitedId { get; set; } = string.Empty;
        public string InviterId { get; set; } = string.Empty;
        public DateTime? AcceptedAt { get; set; }

        public static InvitationResponse MapToDto(InviteFriend inviteFriend)
        {
            return new InvitationResponse
            {
                Id = inviteFriend.Id,
                AcceptedAt = inviteFriend.AcceptedAt,
                IsAccepted = inviteFriend.IsAccepted,
                InviteMethod = inviteFriend.InviteMethod,
                InvitedFriend = inviteFriend.InvitedFriend,
            };
        }
    }
}
