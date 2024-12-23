using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public enum ConversationSubject
    {
        GeneralInquiry,
        TechnicalSupport,
        BillingInquiry,
    }

    public enum ConversationStatus
    {
        Open,
        Closed,
        Pending,
    }

    public class CustomerServiceConversation
    {
        public string Id { get; set; } = Guid.NewGuid().ToString(); // Unique identifier for the customer service conversation
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow; // Timestamp for when the conversation was created
        public DateTime? EndAt { get; set; } // Timestamp for when the conversation ends
        public DateTime? UpdatedAt { get; set; } // Timestamp for the last update to the conversation
        public DateTime? ReceivedAt { get; set; } // Timestamp for the last update to the conversation

        public ConversationStatus Status { get; set; } = ConversationStatus.Open; // Status of the conversation
        public required ConversationSubject Category { get; set; } // Category of the conversation

        // Foreign keys to the involved users
        public required string UserId { get; set; } // Foreign key to the customer

        [ForeignKey(nameof(UserId))]
        public virtual required User Customer { get; set; } // Navigation property

        public required string CustomerServiceOperatorId { get; set; } // Foreign key to the customer service operator

        [ForeignKey(nameof(CustomerServiceOperatorId))]
        public virtual required User CustomerServiceOperator { get; set; } // Navigation property

        public virtual IEnumerable<Message>? Cards { get; set; } = new List<Message>();
    }
}
