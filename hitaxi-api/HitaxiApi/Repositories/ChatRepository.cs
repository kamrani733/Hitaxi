using HitaxiApi.Data;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

public class ChatRepository : IChatRepository
{
    private readonly ApplicationDbContext _context;

    public ChatRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task AddMessage(SendMessageRequest request)
    {
        if (_context.CustomerServiceConversations == null)
            throw new InvalidOperationException("CustomerServiceConversations is not initialized.");

        var conversation = await _context.CustomerServiceConversations.FirstOrDefaultAsync(c =>
            c.Id == request.ConversationId
        );

        if (conversation == null)
            throw new Exception("Conversation not found");

        var sender = await _context.Users.FirstOrDefaultAsync(u => u.Id == request.SenderId);
        if (sender == null)
            throw new Exception("Sender not found");

        var message = new Message
        {
            Sender = sender,
            SenderId = request.SenderId,
            Conversation = conversation,
            ConversationId = request.ConversationId,
            MessageContent = request.Text,
            SentAt = DateTime.UtcNow,
        };

        if (_context.Messages == null)
            throw new InvalidOperationException("Messages is not initialized.");

        _context.Messages.Add(message);
        await _context.SaveChangesAsync();
    }

    public async Task<CustomerServiceConversation?> GetConversationById(string id)
    {
        if (_context.CustomerServiceConversations == null)
            throw new InvalidOperationException("CustomerServiceConversations is not initialized.");

        return await _context
            .CustomerServiceConversations.Include(c => c.Cards)
            .Include(c => c.Customer)
            .Include(c => c.CustomerServiceOperator)
            .FirstOrDefaultAsync(c => c.Id == id);
    }
}
