using HitaxiApi.Data;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

public class InviteFriendRepository : IInviteFriendRepository
{
    private readonly ApplicationDbContext _context;

    public InviteFriendRepository(ApplicationDbContext context)
    {
        _context = context ?? throw new ArgumentNullException(nameof(context));
    }

    public async Task<List<InviteFriend>> GetAllInvitations(string userId)
    {
        if (_context.InviteFriends == null)
            throw new InvalidOperationException("InviteFriends is not initialized.");

        return await _context
            .InviteFriends.Where(InviteFriend => InviteFriend.InviterId == userId)
            .ToListAsync();
    }

    public async Task<InviteFriend?> GetInvitationById(string id)
    {
        if (_context.InviteFriends == null)
            throw new InvalidOperationException("InviteFriends is not initialized.");

        return await _context.InviteFriends.FindAsync(id);
    }

    public async Task<InviteFriend?> SendInvitation(string userId, CreateInvitationRequest request)
    {
        var inviteFriend = new InviteFriend
        {
            InviterId = userId,
            InvitedFriend = request.InvitedFriend,
            InviteMethod = request.InviteMethod,
            IsAccepted = request.IsAccepted, // Uses default if not provided
            SentAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow,
        };
        if (_context.InviteFriends == null)
            throw new InvalidOperationException("InviteFriends is not initialized.");

        _context.InviteFriends.Add(inviteFriend);
        await _context.SaveChangesAsync();
        return inviteFriend;
    }

    public async Task<InviteFriend?> UpdateInvitation(
        string InvitationId,
        UpdateInvitationRequest request
    )
    {
        if (_context.InviteFriends == null)
            throw new InvalidOperationException("Invitation is not initialized.");

        var existingInvitation = await _context.InviteFriends.FindAsync(InvitationId);
        if (existingInvitation == null)
            return null;

        existingInvitation.IsAccepted = request.IsAccepted;
        existingInvitation.UpdatedAt = DateTime.UtcNow;
        existingInvitation.AcceptedAt = DateTime.UtcNow;
        existingInvitation.InvitedId = request.InvitedId;

        return existingInvitation;
    }
}
