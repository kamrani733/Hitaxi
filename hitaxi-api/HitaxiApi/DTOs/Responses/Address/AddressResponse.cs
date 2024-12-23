using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class AddressResponse
    {
        public string Id { get; set; } = string.Empty;

        public string AddressName { get; set; } = string.Empty;
        public string AddressDetail { get; set; } = string.Empty;
        public string Lat { get; set; } = string.Empty;
        public string Lng { get; set; } = string.Empty;
        public string PlaceId { get; set; } = string.Empty;

        public static AddressResponse MapToDto(Address address)
        {
            return new AddressResponse
            {
                Id = address.Id,
                PlaceId = address.PlaceId ?? "",
                Lat = address.Lat ?? "",
                Lng = address.Lng,
                AddressDetail = address.AddressDetail,
                AddressName = address.AddressName ?? "",
            };
        }
    }
}
