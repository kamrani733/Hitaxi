using HitaxiApi.Models; // Ensure this is imported for Conversation and Message models

namespace HitaxiApi.DTOs.Responses
{
    public class ConversationResponse
    {
        public enum ConversationCategory
        {
            GeneralInquiry,
            TechnicalSupport,
            BillingInquiry,
            Feedback,
            Complaint,
        }

        public enum ConversationStatus
        {
            Open,
            Closed,
            Pending,
        }

        public required string Id { get; set; }
        public required ParticipantResponse Participant1 { get; set; } // First participant
        public required ParticipantResponse Participant2 { get; set; } // Second participant
        public ConversationStatus Status { get; set; }
        public ConversationCategory Category { get; set; }
        public IEnumerable<string>? Messages { get; set; }

        public static ConversationResponse MapToDto(Conversation conversation)
        {
            return new ConversationResponse
            {
                Id = conversation.Id,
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
                Status = (ConversationStatus)conversation.Status,
                Category = (ConversationCategory)conversation.Category,
                Messages = conversation.Messages?.Select(m => m.MessageContent),
            };
        }
    }
}
