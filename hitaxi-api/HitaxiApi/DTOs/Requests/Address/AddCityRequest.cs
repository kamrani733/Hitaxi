namespace HitaxiApi.Models.Dtos
{
    public class AddCityRequest
    {
        public required string Name { get; set; } // City name
        public string? DisplayName { get; set; } // Full display name (e.g., "Lviv, Lviv Urban Hromada, Lviv Raion, Lviv Oblast, Ukraine")
        public string? Lat { get; set; } // Latitude
        public string? Lon { get; set; } // Longitude
        public required List<string> BoundingBox { get; set; } // Bounding box as list of strings ["lat_min", "lat_max", "lon_min", "lon_max"]
        public required GeoJson GeoJson { get; set; } // GeoJSON structure
    }
   
}
