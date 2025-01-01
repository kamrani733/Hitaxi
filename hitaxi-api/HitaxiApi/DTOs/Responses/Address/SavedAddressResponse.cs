using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class SavedAddressResponse
    {
        public string Id { get; set; } = string.Empty; // New field for UserSavedAddress ID
        public string AddressName { get; set; } = string.Empty;
        public string AddressDetail { get; set; } = string.Empty;
        public string Lat { get; set; } = string.Empty;
        public string Lng { get; set; } = string.Empty;
        public string PlaceId { get; set; } = string.Empty;

        public static AddressResponse MapToDto(UserSavedAddress userSavedAddress)
        {
            return new AddressResponse
            {
                Id = userSavedAddress.Address.Id, // Map UserSavedAddress ID
                AddressName = userSavedAddress.Address.AddressName ?? "",
                AddressDetail = userSavedAddress.Address.AddressDetail,
                Lat = userSavedAddress.Address.Lat ?? "",
                Lng = userSavedAddress.Address.Lng,
                PlaceId = userSavedAddress.Address.PlaceId ?? "",
            };
        }
    }
}
