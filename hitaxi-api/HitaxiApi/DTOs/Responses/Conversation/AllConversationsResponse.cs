using HitaxiApi.Models; // Ensure this is imported for Conversation and Message models

namespace HitaxiApi.DTOs.Responses
{
    public class ConversationHistoryPagedResponse
    {
        public IEnumerable<AllConversationsResponse> Conversations { get; set; } =
            Enumerable.Empty<AllConversationsResponse>();
        public int TotalCount { get; set; }
    }

    public class AllConversationsResponse
    {
        public required string Id { get; set; }
        public required ParticipantResponse Participant1 { get; set; } // First participant
        public required ParticipantResponse Participant2 { get; set; } // Second participant
        public string? LastMessage { get; set; }
        public DateTime UpdatedAt { get; set; }

        public ConversationStatus Status { get; set; }

        public ConversationCategory Category { get; set; }

        public static AllConversationsResponse MapToDto(Conversation conversation)
        {
            var lastMessage = conversation
                .Messages?.OrderByDescending(m => m.SentAt)
                .FirstOrDefault()
                ?.MessageContent;

            return new AllConversationsResponse
            {
                Id = conversation.Id,
                Status = conversation.Status,
                Category = conversation.Category,
                Participant1 =
                    conversation.Participant1 != null
                        ? ParticipantResponse.MapToDto(conversation.Participant1)
                        : throw new ArgumentNullException(
                            nameof(conversation.Participant1),
                            "Participant1 cannot be null"
                        ),
                Participant2 =
                    conversation.Participant2 != null
                        ? ParticipantResponse.MapToDto(conversation.Participant2)
                        : throw new ArgumentNullException(
                            nameof(conversation.Participant2),
                            "Participant2 cannot be null"
                        ),
                LastMessage = lastMessage ?? "No messages yet", // Provide a default value if no messages
                UpdatedAt = conversation.UpdatedAt ?? DateTime.MinValue,
            };
        }
    }
}
