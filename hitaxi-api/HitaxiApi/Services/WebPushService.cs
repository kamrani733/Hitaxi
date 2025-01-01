using System;
using System.Text;
using Newtonsoft.Json;
using WebPush;

public class WebPushService
{
  private readonly VapidDetails _vapidDetails;

  public WebPushService()
  {
    _vapidDetails = new VapidDetails(
        "mailto:3535bahr2089@gmail.com", // Your contact email
        "BLwe2jjuLKF4NG4WvFVDtjl7ol5dPV9j-3-l4eqQd0eE1MQtJDlhfdNwy8voDd2Mu3Xs9fBAfzy4lKEWgxCXGZE", // Public Key
        "FKzbDsYWWq-wMKNP6M0p09Xm8pg1heF0MRMbX92Lwoc"  // Private Key
    );
  }

  public void SendNotification(string endpoint, string p256dh, string auth, object payload)
  {
    var subscription = new PushSubscription(endpoint, p256dh, auth);
    var webPushClient = new WebPushClient();

    try
    {
      // Serialize the payload to JSON string
      var jsonPayload = JsonConvert.SerializeObject(payload);

      webPushClient.SendNotification(subscription, jsonPayload, _vapidDetails);
      Console.WriteLine("Notification sent successfully.");
    }
    catch (Exception ex)
    {
      Console.WriteLine($"Error sending notification: {ex.Message}");
    }
  }

}
