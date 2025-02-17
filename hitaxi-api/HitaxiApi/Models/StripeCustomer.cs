using System.ComponentModel.DataAnnotations;

namespace HitaxiApi.Models
{
    public class StripeCustomer
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();
        public required string CustomerId { get; set; }
        public required string Name { get; set; }
        public required string Email { get; set; }
    }
}
