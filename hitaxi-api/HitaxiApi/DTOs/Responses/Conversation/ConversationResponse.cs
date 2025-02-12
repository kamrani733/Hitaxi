using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class ConversationResponse
    {
        public required string Id { get; set; }
        public required ParticipantResponse Participant1 { get; set; }
        public required ParticipantResponse Participant2 { get; set; }
        public ConversationStatus Status { get; set; }
        public ConversationCategory Category { get; set; }
        public IEnumerable<MessageResponse>? Messages { get; set; } // Changed from IEnumerable<string> to MessageResponse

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
                Status = conversation.Status,
                Category = conversation.Category,
                // Map each message to a MessageResponse DTO, which now includes the IsRead property.
                Messages = conversation.Messages?.Select(m => MessageResponse.MapToDto(m)),
            };
        }
    }
}
