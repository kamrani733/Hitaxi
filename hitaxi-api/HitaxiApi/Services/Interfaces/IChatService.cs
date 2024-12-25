// IchatService.css
using System.Threading.Tasks;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

namespace HitaxiApi.Services
{
    public interface IChatService
    {
        Task SendMessage(SendMessageRequest request);

        Task<List<Conversation>> GetConversationsByUserIdAsync(string userId);
        Task<Conversation?> GetConversationByIdAsync(string id);
        Task<Conversation?> GetConversationByUsersAsync(string senderId, string receiverId);
        Task<string> StartConversation(SendMessageRequest request);
        Task CloseConversationAsync(string conversationId);
        Task DeleteConversationAsync(string conversationId);
        Task NotifyUsersChatStarted(SendMessageRequest request);

        Task<List<Message>> GetMessagesByConversationId(string conversationId);
    }
}
