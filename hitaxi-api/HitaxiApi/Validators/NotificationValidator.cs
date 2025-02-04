using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

namespace HitaxiApi.Validators
{
    public class NotificationValidator
    {
        public ValidationResult ValidateCreateNotificationRequest(CreateNotificationRequest request)
        {
            var errors = new List<string>();
           if (string.IsNullOrEmpty(request.Title))
                errors.Add("Notification Title is required.");
            if (string.IsNullOrEmpty(request.Message))
                errors.Add("Message is required.");
            return new ValidationResult(errors);
        }

        public ValidationResult ValidateEditNotificationRequest(EditNotificationRequest request)
        {
            var errors = new List<string>();

            if (string.IsNullOrEmpty(request.Title))
                errors.Add("Notification Title is required.");
          if (string.IsNullOrEmpty(request.Message))
                errors.Add("Notification Message is required.");
  
            return new ValidationResult(errors);
        }
    }
}
