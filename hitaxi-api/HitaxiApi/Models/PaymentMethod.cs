using System.ComponentModel.DataAnnotations;

namespace HitaxiApi.Models
{
    public class PaymentMethod
    {
        public string Id { get; set; } = Guid.NewGuid().ToString(); // Unique identifier

        [Required]
        [StringLength(50, ErrorMessage = "Type should not exceed 50 characters.")]
        public string Type { get; set; } = string.Empty; // e.g., "MyWallet", "CreditCard", "PayPal", "BankAccount"
        public string? Currency { get; set; } // Currency associated with the payment method

        public string Status { get; set; } = string.Empty; // Indicates if the method is active or linked
        public DateTime AddedAt { get; set; } = DateTime.UtcNow; // Timestamp for when the payment method was added
        public DateTime? UpdatedAt { get; set; } // Timestamp for the last update

        [Required]
        public string UserId { get; set; } = string.Empty; // Foreign key to Users table

        // Navigation property
        public virtual User User { get; set; } = null!; // Navigation property to the User
        public virtual IEnumerable<Card>? Cards { get; set; } = new List<Card>();
    }
}
