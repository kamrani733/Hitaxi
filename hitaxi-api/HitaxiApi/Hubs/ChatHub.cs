// Chathub.cs
using HitaxiApi.Data;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;

namespace HitaxiApi.Models
{
    public class ChatHub : Hub
    {
        private readonly ApplicationDbContext _context; // Your DbContex

        public ChatHub(ApplicationDbContext context)
        {
            _context = context;
        }

        // This method will be used by the client to send a message to other users
        public async Task SendMessage(
            string senderId,
            string receiverId,
            string text,
            string conversationId
        )
        {
            if (_context.CustomerServiceConversations == null)
                throw new InvalidOperationException(
                    "CustomerServiceConversations is not initialized."
                );

            // Ensure that the conversation exists before sending the message
            var conversation = await _context.CustomerServiceConversations.FirstOrDefaultAsync(c =>
                c.Id == conversationId
            );

            if (conversation == null)
            {
                // Handle the case where the conversation is not found
                return;
            }
            var sender = await _context.Users.FirstOrDefaultAsync(u => u.Id == senderId);
            if (sender == null)
            {
                throw new InvalidOperationException("Sender not found");
            }
            // Create and save the message
            var message = new Message
            {
                Id = Guid.NewGuid().ToString(),
                Sender = sender,
                Conversation = conversation,
                SenderId = senderId,
                MessageContent = text,
                SentAt = DateTime.UtcNow,
                ConversationId = conversationId,
            };

            if (_context.Messages == null)
                throw new InvalidOperationException("Messages is not initialized.");

            _context.Messages.Add(message);
            await _context.SaveChangesAsync();

            // Notify the other side of the chat that a new message has been received
            await Clients.Group(conversationId).SendAsync("ReceiveMessage", senderId, text);
        }

        // This method is for connecting the user to a conversation group
        public async Task JoinConversation(string conversationId)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, conversationId);
        }

        // This method is for disconnecting a user from a conversation group
        public async Task LeaveConversation(string conversationId)
        {
            await Groups.RemoveFromGroupAsync(Context.ConnectionId, conversationId);
        }
    }
}
