using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class PrivacyPolicy
    {
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public string Title { get; set; } = string.Empty;
        public string Text { get; set; } = string.Empty;
        public DateTime? UpdatedAt { get; set; } // Timestamp for the last update
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
