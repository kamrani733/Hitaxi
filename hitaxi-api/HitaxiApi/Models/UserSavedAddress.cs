using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class UserSavedAddress
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();
        [Required]
        public required string UserId { get; set; }
        [Required]
        public required string AddressId { get; set; }

        [ForeignKey(nameof(UserId))]
        public required virtual User User { get; set; }
        [ForeignKey(nameof(AddressId))]
        public required virtual Address Address { get; set; }
    }
}
