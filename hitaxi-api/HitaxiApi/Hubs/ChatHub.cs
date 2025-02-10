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
            if (
                string.IsNullOrEmpty(senderId)
                || string.IsNullOrEmpty(receiverId)
                || string.IsNullOrEmpty(text)
            )
            {
                throw new ArgumentException("Sender, receiver, or text cannot be null or empty");
            }

            Console.WriteLine($"Sending message: {text} from {senderId} to {receiverId}");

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
