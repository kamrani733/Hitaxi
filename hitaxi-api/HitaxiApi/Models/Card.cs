using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class Card
    {
        public string Id { get; set; } = Guid.NewGuid().ToString(); // Unique identifier

        [Required]
        [StringLength(
            16,
            MinimumLength = 13,
            ErrorMessage = "Card number must be between 13 and 16 digits."
        )]
        public string Number { get; set; } = string.Empty; // Card number

        [Required]
        public string PaymentMethodId { get; set; } = string.Empty; // Foreign key to PaymentMethods table

        [Required]
        public DateTime ExpireAt { get; set; } // Expiration date

        [Required]
        [Range(100, 9999, ErrorMessage = "CVV must be 3-4 digits.")]
        public int CVV { get; set; } // Security code

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow; // Timestamp for when the card was added
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow; // Timestamp for the last update
        public DateTime? DeletedAt { get; set; } // Timestamp for soft deletion (if applicable)

        public bool IsActive { get; set; } = true; // Track if the card is active
        public string CardType { get; set; } = "Credit"; // Card type (Credit, Debit, Prepaid)
        public string Issuer { get; set; } = "Unknown"; // Card issuer (e.g., Visa, MasterCard, etc.)
        public string? BillingAddressId { get; set; } // Link to billing address

        // Navigation property
        [ForeignKey(nameof(PaymentMethodId))]
        public virtual PaymentMethod PaymentMethod { get; set; } = null!;
    }
}
