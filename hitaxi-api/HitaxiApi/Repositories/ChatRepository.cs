using HitaxiApi.Data;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Exceptions; // Add this line to import the custom exception
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

namespace HitaxiApi.Repositories
{
    public class ChatRepository : IChatRepository
    {
        private readonly ApplicationDbContext _context;

        public ChatRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        private async Task<User> GetUserOrThrowAsync(string userId)
        {
            if (_context.Users == null)
                throw new InvalidOperationException("Users set cannot be null.");

            var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == userId);
            if (user == null)
                throw new EntityNotFoundException($"User with ID {userId} not found.");
            return user;
        }

        private async Task<Conversation?> GetConversationOrThrowAsync(string conversationId)
        {
            if (_context.Conversations == null)
                throw new InvalidOperationException("Conversations set cannot be null.");

            var conversation = await _context
                .Conversations.Include(c => c.Participant1)
                .Include(c => c.Participant2)
                .Include(c => c.Messages)
                .FirstOrDefaultAsync(c => c.Id == conversationId);

            if (conversation == null)
                return null;

            return conversation;
        }

        public async Task<Conversation> CreateConversationAsync(Conversation conversation)
        {
            if (_context.Conversations == null)
                throw new InvalidOperationException("Conversations set cannot be null.");
            Console.WriteLine(
                $"Category: {conversation.Category}, Participant1Id: {conversation.Participant1Id}, Participant2Id: {conversation.Participant2Id}"
            );
            conversation.UpdatedAt = DateTime.UtcNow;

            _context.Conversations.Add(conversation);
            await _context.SaveChangesAsync();

            return conversation;
        }

        public async Task<Conversation?> GetConversationByIdAsync(string conversationId)
        {
            return await GetConversationOrThrowAsync(conversationId);
        }

        public async Task<Conversation?> GetConversationByUsersAsync(string conversationId)
        {
            if (_context.Conversations == null)
                throw new InvalidOperationException("Conversations set cannot be null.");

            return await _context.Conversations.FirstOrDefaultAsync(c => c.Id == conversationId);
        }

        public async Task SaveMessageAsync(Message message)
        {
            if (_context.Messages == null || _context.Conversations == null)
                throw new InvalidOperationException("Messages set cannot be null.");
            using var transaction = await _context.Database.BeginTransactionAsync();

            _context.Messages.Add(message);
            // Update the conversation's LastMessageTime and UpdatedAt fields
            var conversation = await _context.Conversations.FirstOrDefaultAsync(c =>
                c.Id == message.ConversationId
            );
            if (conversation != null)
            {
                conversation.UpdatedAt = DateTime.UtcNow;
                _context.Conversations.Update(conversation);
            }

            await _context.SaveChangesAsync();
            await transaction.CommitAsync();
        }

        public async Task<User> GetUserAsync(string userId)
        {
            return await GetUserOrThrowAsync(userId);
        }

        public async Task CloseConversationAsync(string conversationId)
        {
            var conversation = await GetConversationOrThrowAsync(conversationId);
            if (_context.Conversations == null)
                throw new InvalidOperationException("Conversations set cannot be null.");
            if (conversation == null)
                throw new InvalidOperationException("Conversation Not Found.");

            conversation.Status = ConversationStatus.Closed;
            conversation.UpdatedAt = DateTime.UtcNow;
            Console.WriteLine($"Closed: {conversation.UpdatedAt}");
            _context.Conversations.Update(conversation);
            await _context.SaveChangesAsync();
        }

        public async Task<List<Message>> GetMessagesByConversationId(string conversationId)
        {
            var conversation = await GetConversationOrThrowAsync(conversationId);
            if (conversation == null)
                throw new InvalidOperationException("Couldn't find the conversation.");

            if (conversation.Messages == null)
                throw new InvalidOperationException("Messages collection cannot be null.");

            return conversation.Messages.OrderBy(m => m.SentAt).ToList();
        }

        public async Task UpdateConversationAsync(Conversation conversation)
        {
            if (_context.Conversations == null)
                throw new InvalidOperationException("Conversations set cannot be null.");
            conversation.UpdatedAt = DateTime.UtcNow;
            _context.Conversations.Update(conversation);
            await _context.SaveChangesAsync();
        }

        public async Task<bool> DeleteConversationAsync(string conversationId)
        {
            var conversation = await GetConversationOrThrowAsync(conversationId);

            if (_context.Conversations == null || _context.Messages == null)
                throw new InvalidOperationException("Conversations set cannot be null.");
            if (conversation == null)
                throw new InvalidOperationException("Conversation Not Found.");
            _context.Conversations.Remove(conversation);
            // Find all messages associated with this conversation
            var messagesToDelete = _context.Messages.Where(m => m.ConversationId == conversationId);

            // Remove all associated messages
            _context.Messages.RemoveRange(messagesToDelete);
            _context.Conversations.Remove(conversation);

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<List<Conversation>> GetConversationsByUserIdAsync(string userId)
        {
            if (_context.Conversations == null)
                throw new InvalidOperationException("Conversations set cannot be null.");

            return await _context
                .Conversations.Where(c => c.Participant1Id == userId || c.Participant2Id == userId)
                .Include(c => c.Participant1)
                .Include(c => c.Messages)
                .Include(c => c.Participant2)
                .ToListAsync();
        }

        public async Task<List<Conversation>?> GetActiveTripConversationsByUserIdAsync(
            string userId
        )
        {
            if (_context.Conversations == null)
                throw new InvalidOperationException("Conversations set cannot be null.");

            return await _context
                .Conversations.Where(c =>
                    (c.Participant1Id == userId || c.Participant2Id == userId)
                    && c.Category == ConversationCategory.Trip
                    && c.Status == ConversationStatus.Open
                )
                .Include(c => c.Participant1)
                .Include(c => c.Messages)
                .Include(c => c.Participant2)
                .ToListAsync();
        }

        public async Task<List<Conversation>> GetCustomerConversationByUsersAsync(string userId)
        {
            if (_context.Conversations == null)
                throw new InvalidOperationException("Conversations set cannot be null.");

            return await _context
                .Conversations.Where(c =>
                    (c.Participant1Id == userId || c.Participant2Id == userId)
                    && c.Category == ConversationCategory.GeneralInquiry
                    && c.Status != ConversationStatus.Closed
                )
                .Include(c => c.Participant1)
                .Include(c => c.Messages)
                .Include(c => c.Participant2)
                .ToListAsync();
        }

        public async Task CloseOldConversationsAsync(string userId)
        {
            if (_context.Conversations == null)
                throw new InvalidOperationException("Conversations set cannot be null.");

            var conversations = await _context
                .Conversations.Where(c => c.Participant1Id == userId || c.Participant2Id == userId)
                .Where(c => c.Status == ConversationStatus.Open)
                .ToListAsync();
            foreach (var conversation in conversations)
            {
                if (conversation.CreatedAt.AddMinutes(30) < DateTime.UtcNow)
                {
                    conversation.Status = ConversationStatus.Closed;

                    conversation.UpdatedAt = DateTime.UtcNow;
                    _context.Conversations.Update(conversation);
                }
            }

            await _context.SaveChangesAsync();
        }

        public async Task MarkMessagesAsRead(string conversationId, string userId)
        {
            if (_context.Messages == null)
                throw new InvalidOperationException("Messages set cannot be null.");

            {
                await _context.Database.ExecuteSqlInterpolatedAsync(
                    $@"UPDATE Messages 
           SET IsRead = true 
           WHERE ConversationId = {conversationId} 
             AND SenderId <> {userId} 
             AND IsRead = false"
                );
            }
        }

        public async Task<List<Conversation>> GetPendingConversationsForUserAsync(string userId)
        {
            if (_context.Conversations == null)
                throw new InvalidOperationException("Conversations set cannot be null.");

            var conversations = await _context
                .Conversations.Where(m =>
                    m.Status == ConversationStatus.Pending
                    && (m.Participant2Id == userId || m.Participant1Id == userId)
                )
                .Include(c => c.Participant1)
                .Include(c => c.Participant2)
                .Include(c => c.Messages) // If needed
                .ToListAsync();
            if (conversations == null)
                return new List<Conversation>();
            return conversations;
        }

        public async Task<ConversationHistoryPagedResponse> GetAllConversationsAsync(
            string userId,
            int pageSize,
            int pageNumber,
            ConversationCategory category
        )
        {
            if (_context.Conversations == null)
                throw new InvalidOperationException("Conversations set cannot be null.");

            // Build the base query with the desired filtering
            var baseQuery = _context.Conversations.Where(c =>
                (c.Participant1Id == userId || c.Participant2Id == userId) && c.Category == category
            );

            // Get the total count of matching conversations
            var totalCount = await baseQuery.CountAsync();

            // Retrieve the paged conversations
            var conversations = await baseQuery
                .Include(c => c.Participant1)
                .Include(c => c.Messages)
                .Include(c => c.Participant2)
                .OrderByDescending(c => c.CreatedAt) // Ensure CreatedAt is properly indexed
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            // Map the conversation entities to the DTOs
            var mappedConversations = conversations
                .Select(AllConversationsResponse.MapToDto)
                .ToList();

            // Return the paged response with the total count
            return new ConversationHistoryPagedResponse
            {
                Conversations = mappedConversations,
                TotalCount = totalCount,
            };
        }

        public async Task<ConversationHistoryPagedResponse> GetAllUsersConversations(
            string? userId,
            int pageSize,
            int pageNumber,
            ConversationCategory? category,
            string? searchTerm
        )
        {
            if (_context.Conversations == null)
                throw new InvalidOperationException("Conversations set cannot be null.");
            var query = _context.Conversations.AsQueryable();
            if (category != null)
            {
                query = query.Where(c => c.Category == category);
            }
            // Build the base query with the desired filtering
            if (userId != null)
            {
                query = query.Where(c => c.Participant1Id == userId || c.Participant2Id == userId);
            }

            if (!string.IsNullOrEmpty(searchTerm))
            {
                string lowerSearch = searchTerm.ToLower();
                query = query.Where(c =>
                    c.Messages != null
                    && c.Messages.Any(m => m.MessageContent.ToLower().Contains(lowerSearch))
                );
            }

            // Retrieve the paged conversations
            var conversations = await query
                .Include(c => c.Participant1)
                .Include(c => c.Messages)
                .Include(c => c.Participant2)
                .OrderByDescending(c => c.CreatedAt) // Ensure CreatedAt is properly indexed
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            // Map the conversation entities to the DTOs
            var mappedConversations = conversations
                .Select(AllConversationsResponse.MapToDto)
                .ToList();
            // Get the total count of matching conversations
            var totalCount = await query.CountAsync();

            // Return the paged response with the total count
            return new ConversationHistoryPagedResponse
            {
                Conversations = mappedConversations,
                TotalCount = totalCount,
            };
        }
    }
}
