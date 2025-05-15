// IchatService.css
using System.Threading.Tasks;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;

namespace HitaxiApi.Services
{
    public interface IChatService
    {
        Task<List<Conversation>> GetPendingConversationsForUser(string userId);
        Task UpdateConversationAsync(string conversationId);
        Task<List<Conversation>> GetCustomerConversationByUsersAsync(string userId);
        Task<List<Conversation>?> GetActiveTripConversationsByUserIdAsync(string userId);

        Task SendMessage(SendMessageRequest request);
        Task MarkMessagesAsRead(string conversationId, string userId);
        Task<List<Conversation>> GetConversationsByUserIdAsync(string userId);
        Task CloseOldConversationsAsync(string senderId);

        Task<ConversationHistoryPagedResponse> GetAllConversations(
            string userId,
            int pageSize,
            int pageNumber,
            ConversationCategory category
        );
        Task<ConversationHistoryPagedResponse> GetAllUsersConversations(
            string? userId,
            int pageSize,
            int pageNumber,
            ConversationCategory? category,
            string? searchTerm
        );

        Task<Conversation?> GetConversationByIdAsync(string id);
        Task<Conversation?> GetConversationByUsersAsync(string conversationId);
        Task<string> StartCustomerServiceConversation(SendMessageRequest request);

        Task<string> StartConversation(SendMessageRequest request);

        Task CloseConversationAsync(string conversationId);
        Task<bool> DeleteConversationAsync(string conversationId);
        Task NotifyUsersChatStarted(SendMessageRequest request);

        Task<List<Message>> GetMessagesByConversationId(string conversationId);
    }
}
