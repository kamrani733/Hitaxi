// Message.cs
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class Message
    {
        public string Id { get; set; } = Guid.NewGuid().ToString(); // Unique identifier for each message
        public DateTime SentAt { get; set; } = DateTime.UtcNow; // Timestamp for when the message was sent
        public required string MessageContent { get; set; } // Message content (could be plain text)

        // Foreign key for conversation ID
        [Required]
        public required string ConversationId { get; set; }

        // The sender and receiver are both Users. The role is determined by the "MessageRole"
        [Required]
        public required string SenderId { get; set; }

        [ForeignKey(nameof(SenderId))]
        public virtual User Sender { get; set; } = null!; // Sender (can be a customer, driver, or customer service)

        [ForeignKey(nameof(ConversationId))]
        public virtual Conversation Conversation { get; set; } = null!; // Link to Conversation

        public bool IsDelivered { get; set; } // updated when delivered
        public bool IsRead { get; set; } // updated when the other party reads it
    }
}
