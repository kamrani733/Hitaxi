namespace HitaxiApi.Models
{
    public class GeoJson
    {
        public string Type { get; set; } = "Polygon"; // Type of the geometry, e.g., "Polygon"
        public required List<List<List<double>>> Coordinates { get; set; } // Coordinates of the polygon
    }

    public class City
    {
        public string Id { get; set; } = Guid.NewGuid().ToString(); // Unique identifier
        public required string Name { get; set; }
        public string? DisplayName { get; set; }
        public string? Lat { get; set; }
        public string? Lon { get; set; }
        public required List<double> BoundingBox { get; set; }
        public required string GeoJson { get; set; } // You could store the GeoJSON as a string or in a more structured format
    }
}
