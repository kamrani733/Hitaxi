// IInviteFriendService.cs

using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IInviteFriendRepository
{
    Task<InviteFriend?> GetInvitationById(string id);
    Task<List<InviteFriend>> GetAllInvitations(string userId);
    Task<InviteFriend?> SendInvitation(string userId, CreateInvitationRequest request);
    Task<InviteFriend?> UpdateInvitation(string InvitationId, UpdateInvitationRequest request);
}
