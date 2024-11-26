using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class Security
    {
        public required string SecId { get; set; } // Primary key
        public bool RememberMeOn { get; set; }
        public bool FaceIdOn { get; set; }
        public bool BiometricIdOn { get; set; }
      
        // Foreign key to User
        [Required]
        public required string UserId { get; set; }

        [ForeignKey("UserId")]
        public required virtual User User { get; set; } // Use `set` to allow EF to populate it

    }
}
