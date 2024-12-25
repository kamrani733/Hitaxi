using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class FAQ
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public required string Question { get; set; } = string.Empty;
        public required string Answer { get; set; } = string.Empty;
        public required string Keyword { get; set; } = string.Empty; // Comma-separated list of keywords for filtering
        public DateTime? UpdatedAt { get; set; } // Timestamp for the last update
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
