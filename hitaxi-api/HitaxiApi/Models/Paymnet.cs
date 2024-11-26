using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class Payment
    {
        public required string PayId { get; set; } // Primary key
    
        // Foreign key to User
        [Required]
        public required string UserId { get; set; }

        [ForeignKey("UserId")]
        public required virtual User User { get; set; } // Use `set` to allow EF to populate it

    }
}
