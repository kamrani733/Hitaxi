using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public class InviteFriendService : IInviteFriendService
{
    private readonly IInviteFriendRepository _inviteFriendRepository;

    public InviteFriendService(IInviteFriendRepository inviteFriendRepository)
    {
        _inviteFriendRepository = inviteFriendRepository;
    }

    public async Task<List<InviteFriend>> GetAllInvitations(string userId)
    {
        return await _inviteFriendRepository.GetAllInvitations(userId);
    }

    public async Task<InviteFriend?> GetInvitationById(string id)
    {
        return await _inviteFriendRepository.GetInvitationById(id);
    }

    public async Task<InviteFriend?> SendInvitation(string userId, CreateInvitationRequest request)
    {
        return await _inviteFriendRepository.SendInvitation(userId, request);
    }

    public async Task<InviteFriend?> UpdateInvitation(string InvitationId, UpdateInvitationRequest request)
    {
        return await _inviteFriendRepository.UpdateInvitation(InvitationId, request);
    }


}
