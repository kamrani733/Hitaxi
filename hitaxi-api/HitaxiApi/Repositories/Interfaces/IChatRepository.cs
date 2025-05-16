// IChatRepository.cs
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;

namespace HitaxiApi.Repositories
{
    public interface IChatRepository
    {
        Task<ConversationHistoryPagedResponse> GetAllUsersConversations(
            string? userId,
            int pageSize,
            int pageNumber,
            ConversationCategory? category,
            string? searchTerm
        );

        Task<List<Conversation>> GetCustomerConversationByUsersAsync(string userId);
        Task<List<Conversation>?> GetActiveTripConversationsByUserIdAsync(string userId);
        Task<Conversation?> GetConversationByIdAsync(string userId);
        Task<Conversation?> GetConversationByUsersAsync(string conversationId);
        Task<List<Conversation>> GetConversationsByUserIdAsync(string userId);
        Task<Conversation> CreateConversationAsync(Conversation conversation);
        Task MarkMessagesAsRead(string conversationId, string userId);
        Task SaveMessageAsync(Message message);
        Task CloseConversationAsync(string conversationId);
        Task<User> GetUserAsync(string userId);
        Task UpdateConversationAsync(Conversation conversation);
        Task<List<Conversation>> GetPendingConversationsForUserAsync(string userId);
        Task<bool> DeleteConversationAsync(string conversationId);
        Task<List<Message>> GetMessagesByConversationId(string conversationId);
        Task<ConversationHistoryPagedResponse> GetAllConversationsAsync(
            string userId,
            int pageSize,
            int pageNumber,
            ConversationCategory category
        );
        Task CloseOldConversationsAsync(string senderId);
    }
}
