using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;
using HitaxiApi.Repositories;
using HitaxiApi.Validators;
using Microsoft.AspNetCore.SignalR;

namespace HitaxiApi.Services
{
    public class ChatService : IChatService
    {
        private readonly IChatRepository _repository;
        private readonly IHubContext<ChatHub> _chatHubContext;
        private readonly ChatValidator _chatValidator;

        public ChatService(
            ChatValidator chatValidator,
            IChatRepository repository,
            IHubContext<ChatHub> chatHubContext
        )
        {
            _repository = repository;
            _chatHubContext = chatHubContext;
            _chatValidator = chatValidator;
        }

        public async Task MarkMessagesAsRead(string conversationId, string userId)
        {
            await _repository.MarkMessagesAsRead(conversationId, userId);
        }

        public async Task<List<Conversation>> GetPendingConversationsForUser(string userId)
        {
            return await _repository.GetPendingConversationsForUserAsync(userId);
        }

        public async Task<List<Conversation>?> GetActiveTripConversationsByUserIdAsync(
            string userId
        )
        {
            return await _repository.GetActiveTripConversationsByUserIdAsync(userId);
        }

        public async Task<List<Conversation>> GetCustomerConversationByUsersAsync(string userId)
        {
            return await _repository.GetCustomerConversationByUsersAsync(userId);
        }

        public async Task UpdateConversationAsync(string conversationId)
        {
            // Update the conversation status to Open.
            var existimgConversation = await _repository.GetConversationByIdAsync(conversationId);
            if (existimgConversation == null)
            {
                throw new InvalidOperationException("Conversation not found.");
            }
            existimgConversation.Status = ConversationStatus.Open;
            existimgConversation.UpdatedAt = DateTime.UtcNow;
            await _repository.UpdateConversationAsync(existimgConversation);
        }

        public async Task SendMessage(SendMessageRequest request)
        {
            var conversation = await _repository.GetConversationByUsersAsync(
                request.ConversationId
            );
            if (conversation == null)
                throw new InvalidOperationException("Conversation not found.");

            if (conversation.Status == ConversationStatus.Closed)
                throw new InvalidOperationException(
                    "Cannot send messages. The conversation is closed."
                );

            var user = await _repository.GetUserAsync(request.SenderId);
            var validationResult = _chatValidator.ValidateSendMessageRequest(request);
            if (!validationResult.IsValid)
            {
                throw new ArgumentException("Invalid Chat request.");
            }
            var message = new Message
            {
                Sender = user,
                Conversation = conversation,
                SenderId = request.SenderId,
                MessageContent = request.Text,
                SentAt = DateTime.UtcNow,
                ConversationId = conversation.Id,
            };
            await _repository.SaveMessageAsync(message);
        }

        public async Task<Conversation?> GetConversationByUsersAsync(string conversationId)
        {
            return await _repository.GetConversationByUsersAsync(conversationId);
        }

        public async Task<List<Conversation>> GetConversationsByUserIdAsync(string userId)
        {
            return await _repository.GetConversationsByUserIdAsync(userId);
        }

        public async Task<Conversation?> GetConversationByIdAsync(string id)
        {
            return await _repository.GetConversationByIdAsync(id);
        }

        public async Task<string> StartCustomerServiceConversation(SendMessageRequest request)
        {
            await _repository.CloseOldConversationsAsync(request.SenderId);
            var conversation = new Conversation
            {
                Participant1Id = request.SenderId,
                Participant2Id = request.ReceiverId,
                Status = ConversationStatus.Pending, // <-- Set to Pending initially
                Category = ConversationCategory.GeneralInquiry,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
            };
            await _repository.CreateConversationAsync(conversation);
            return conversation.Id;
        }

        public async Task CloseOldConversationsAsync(string senderId)
        {
            await _repository.CloseOldConversationsAsync(senderId);
        }

        public async Task<string> StartConversation(SendMessageRequest request)
        {
            Console.WriteLine("Starting conversation 0***************");

            // Close old conversations
            await _repository.CloseOldConversationsAsync(request.SenderId);
            await _repository.CloseOldConversationsAsync(request.ReceiverId);

            // Validate both participants exist
            var conversation = new Conversation
            {
                Participant1Id = request.SenderId,
                Participant2Id = request.ReceiverId,
                Status = ConversationStatus.Open,
                Category = ConversationCategory.Trip,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
            };

            Console.WriteLine("Starting conversation 2");
            await _repository.CreateConversationAsync(conversation);
            return conversation.Id;
        }

        public async Task CloseConversationAsync(string conversationId)
        {
            await _repository.CloseConversationAsync(conversationId);
        }

        public async Task<List<Message>> GetMessagesByConversationId(string conversationId)
        {
            return await _repository.GetMessagesByConversationId(conversationId);
        }

        public async Task<bool> DeleteConversationAsync(string conversationId)
        {
            return await _repository.DeleteConversationAsync(conversationId);
        }

        // Moved to the service
        public async Task NotifyUsersChatStarted(SendMessageRequest request)
        {
            await _chatHubContext
                .Clients.User(request.SenderId)
                .SendAsync("StartChat", request.SenderId, request.ReceiverId, "Chat started");
            await _chatHubContext
                .Clients.User(request.ReceiverId)
                .SendAsync("StartChat", request.SenderId, request.ReceiverId, "Chat started");
        }

        public async Task<ConversationHistoryPagedResponse> GetAllConversations(
            string userId,
            int pageSize,
            int pageNumber,
            ConversationCategory category
        ) => await _repository.GetAllConversationsAsync(userId, pageSize, pageNumber, category);

        public async Task<ConversationHistoryPagedResponse> GetAllUsersConversations(
            string? userId,
            int pageSize,
            int pageNumber,
            ConversationCategory? category,
            string? searchTerm
        ) =>
            await _repository.GetAllUsersConversations(
                userId,
                pageSize,
                pageNumber,
                category,
                searchTerm
            );
    }
}
