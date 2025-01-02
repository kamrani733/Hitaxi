using System.Security.Claims;
using HitaxiApi.Models;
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

    // Method to send notification with dynamic subscription info from the database
    public void SendNotification(User user, object payload)
    {

        // Get user subscription details from the UserService (database)
        if (user == null)
        {
            Console.WriteLine("User not found.");
            return;
        }

        // Extract the subscription details from the user object
        var subscription = new PushSubscription(user.NotifKey.url, user.NotifKey.p256dh, user.NotifKey.auth);
        var webPushClient = new WebPushClient();


        try
        {
            // Serialize the payload to JSON string
            var jsonPayload = JsonConvert.SerializeObject(payload);
            Console.WriteLine("Received payload: " + JsonConvert.SerializeObject(payload));

            // Send the push notification
            webPushClient.SendNotification(subscription, jsonPayload, _vapidDetails);
            Console.WriteLine("Notification sent successfully.");
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error sending notification: {ex.Message}");
        }
    }

}
