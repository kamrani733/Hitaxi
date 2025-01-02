namespace HitaxiApi.DTOs.Requests
{

  public class NotificationRequest
  {
    public required string Endpoint { get; set; }
    public required string P256dh { get; set; }
    public required string Auth { get; set; }
    public required NotificationPayload Payload { get; set; }
  }

  public class NotificationPayload
  {
    public required string Title { get; set; }
    public required string Body { get; set; }
    public required string Icon { get; set; }
    public required string Badge { get; set; }
    public required string ClickAction { get; set; }
  }

}
