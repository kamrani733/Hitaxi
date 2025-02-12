using System.Threading.Tasks;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Services;
using Microsoft.AspNetCore.SignalR;

namespace HitaxiApi.Models
{
    public class ChatHub : Hub
    {
        private readonly IChatService _chatService;

        public ChatHub(IChatService chatService)
        {
            _chatService = chatService;
        }

        public async Task StartConversation(
            string senderId,
            string receiverId,
            string conversationId
        )
        {
            await JoinConversation(conversationId);

            // Notify users
            await Clients
                .Group(conversationId)
                .SendAsync("StartChat", senderId, receiverId, "Chat started");
        }

        public async Task SendMessage(
            string senderId,
            string receiverId,
            string text,
            string conversationId
        )
        {
            try
            {
                // Check if conversation exists and is open
                var conversation = await _chatService.GetConversationByIdAsync(conversationId);
                if (conversation == null)
                {
                    throw new InvalidOperationException("The conversation does not exist.");
                }

                // Proceed with sending the message
                if (
                    string.IsNullOrEmpty(senderId)
                    || string.IsNullOrEmpty(receiverId)
                    || string.IsNullOrEmpty(text)
                )
                {
                    throw new ArgumentException(
                        "Sender, receiver, or text cannot be null or empty"
                    );
                }

                await _chatService.SendMessage(
                    new SendMessageRequest
                    {
                        SenderId = senderId,
                        ReceiverId = receiverId,
                        Text = text,
                        ConversationId = conversationId,
                    }
                );

                Console.WriteLine($"Message sent, broadcasting to group {conversationId}");
                await Clients.Group(conversationId).SendAsync("ReceiveMessage", senderId, text);
            }
            catch (InvalidOperationException ex)
            {
                // Specific error handling for closed conversations or invalid states
                Console.WriteLine($"Error in SendMessage: {ex.Message}");
                await Clients.Caller.SendAsync("Error", ex.Message); // Send a specific error message back to the client
                throw; // Re-throw if you need to propagate it
            }
            catch (Exception ex)
            {
                // General error handling
                Console.WriteLine($"Unexpected error in SendMessage: {ex.Message}");
                await Clients.Caller.SendAsync("ConversationClosedError", ex.Message);
                throw; // Re-throw if you need to propagate it
            }
        }

        public async Task JoinConversation(string conversationId)
        {
            Console.WriteLine($"Joining conversation: {conversationId}");
            await Groups.AddToGroupAsync(Context.ConnectionId, conversationId);
        }

        public async Task LeaveConversation(string conversationId)
        {
            await Groups.RemoveFromGroupAsync(Context.ConnectionId, conversationId);
        }
    }
}
