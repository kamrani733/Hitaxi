using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Validators;

public class InviteFriendService : IInviteFriendService
{
    private readonly IInviteFriendRepository _inviteFriendRepository;
    private readonly InviteFriendValidator _inviteFriendValidator;

    public InviteFriendService(IInviteFriendRepository inviteFriendRepository, InviteFriendValidator inviteFriendValidator)
    {
        _inviteFriendRepository = inviteFriendRepository;
        _inviteFriendValidator = inviteFriendValidator;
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
        var validationResult = _inviteFriendValidator.ValidateCreateInvitationRequest(request);
        if (!validationResult.IsValid)
        {
            throw new ArgumentException("Invalid invitation request: " + string.Join(", ", validationResult.Errors));
        }

        return await _inviteFriendRepository.SendInvitation(userId, request);
    }

    public async Task<InviteFriend?> UpdateInvitation(string InvitationId, UpdateInvitationRequest request)
    {
        var validationResult = _inviteFriendValidator.ValidateUpdateInvitationRequest(request);
        if (!validationResult.IsValid)
        {
            throw new ArgumentException("Invalid invitation request: " + string.Join(", ", validationResult.Errors));
        }
        return await _inviteFriendRepository.UpdateInvitation(InvitationId, request);
    }


}
