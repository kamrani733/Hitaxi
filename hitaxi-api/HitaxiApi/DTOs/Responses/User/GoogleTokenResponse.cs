using System.Text.Json.Serialization;
using HitaxiApi.Models;

namespace HitaxiApi.DTOs.Responses
{
    public class GoogleTokenResponse
    {
        [JsonPropertyName("access_token")]
        public required string AccessToken { get; set; }

        [JsonPropertyName("expires_in")]
        public int ExpiresIn { get; set; }

        [JsonPropertyName("id_token")]
        public required string IdToken { get; set; }
    }
}
