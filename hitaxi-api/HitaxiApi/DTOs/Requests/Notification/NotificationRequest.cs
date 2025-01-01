namespace HitaxiApi.DTOs.Requests
{
  public class NotificationRequest
{
    public required string Endpoint { get; set; }
    public required string P256dh { get; set; }
    public required string Auth { get; set; }
    public required object Payload { get; set; } // Change this to object to handle the nested structure
}

}
