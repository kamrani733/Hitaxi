using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public enum ConversationCategory
    {
        GeneralInquiry,
        TechnicalSupport,
        BillingInquiry,
        Feedback,
        Complaint,
        Trip,
    }

    public enum ConversationStatus
    {
        Open,
        Closed,
        Pending,
    }

    public class Conversation
    {
        public string Id { get; set; } = Guid.NewGuid().ToString(); // Unique identifier for the conversation
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow; // Timestamp for creation
        public DateTime? EndedAt { get; set; } // Timestamp for when the conversation ends
        public DateTime? UpdatedAt { get; set; } = DateTime.UtcNow; // Timestamp for the last update
        public ConversationStatus Status { get; set; } = ConversationStatus.Open; // Status of the conversation
        public required ConversationCategory Category { get; set; } // Category of the conversation

        // Foreign keys to the participants
        public required string Participant1Id { get; set; } // Foreign key for one participant (e.g., initiator)

        [ForeignKey(nameof(Participant1Id))]
        public virtual User Participant1 { get; set; } = null!; // Navigation property for one participant

        public required string Participant2Id { get; set; } // Foreign key for the other participant (e.g., responder)

        [ForeignKey(nameof(Participant2Id))]
        public virtual User Participant2 { get; set; } = null!; // Navigation property for the other participant

        public virtual IEnumerable<Message>? Messages { get; set; } = new List<Message>(); // Messages exchanged in the conversation
    }
}
