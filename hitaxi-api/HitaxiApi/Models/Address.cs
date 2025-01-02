using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace HitaxiApi.Models
{
    public class Address
    {
        [Key]
        public string Id { get; set; } = Guid.NewGuid().ToString();

        [Required(ErrorMessage = "PlaceId is required.")]
        public string PlaceId { get; set; } = string.Empty;

        [Required(ErrorMessage = "AddressDetail is required.")]
        public string AddressDetail { get; set; } = string.Empty;

        [Required(ErrorMessage = "AddressName is required.")]
        public string AddressName { get; set; } = string.Empty;

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        
        public DateTime? DeletedAt { get; set; }

        [Required]
        public bool IsDeleted { get; set; } = false;

        public DateTime? UpdatedAt { get; set; }

        public DateTime? LastSearchedAt { get; set; }

        // Change Lat and Lng to decimal (or float) for better validation
        [Required(ErrorMessage = "Latitude is required.")]
        public string Lat { get; set; } = string.Empty;

        [Required(ErrorMessage = "Longitude is required.")]
        public string Lng { get; set; } = string.Empty;

        [Required(ErrorMessage = "UserId is required.")]
        public string UserId { get; set; } = string.Empty;

        [ForeignKey(nameof(UserId))]
        public virtual User User { get; set; } = null!;

        public virtual IEnumerable<Trip> AddressAsDropoff { get; set; } = new List<Trip>();
        public virtual IEnumerable<Trip> AddressAsPickup { get; set; } = new List<Trip>();

    }
}
