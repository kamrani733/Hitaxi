namespace HitaxiApi.DTOs.Requests
{
    public class CreateAddressRequest
    {
        public string AddressName { get; set; } = string.Empty;
        public string AddressDetail { get; set; } = string.Empty;
        public string Lat { get; set; } = string.Empty;
        public string Lng { get; set; } = string.Empty;
        public string PlaceId { get; set; } = string.Empty;
    }
}
