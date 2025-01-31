// ResetPassword.cs
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class PasswordResetCode
    {
        public string Id { get; set; } = Guid.NewGuid().ToString(); // Unique identifier for each password reset code
        public DateTime ExpirationTime { get; set; } = DateTime.UtcNow.AddHours(1); // Timestamp for when the code expires
        public required string Code { get; set; } // The password reset code

        public bool IsUsed { get; set; } // Add this property

        // Foreign key for user ID
        [Required]
        public required string UserId { get; set; }

        [ForeignKey(nameof(UserId))]
        public virtual User User { get; set; } = null!; // Link to User
    }
}
