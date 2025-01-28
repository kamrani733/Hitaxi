using HitaxiApi.DTOs.Requests;
namespace HitaxiApi.Validators
{
  public class ChatValidator
  {
    public ValidationResult ValidateSendMessageRequest(SendMessageRequest request)
    {
      var errors = new List<string>();

      if (string.IsNullOrEmpty(request.SenderId))
        errors.Add("Sender ID cannot be null or empty.");
      if (string.IsNullOrEmpty(request.ReceiverId))
        errors.Add("Receiver ID cannot be null or empty.");
      if (string.IsNullOrEmpty(request.Text))
        errors.Add("Message content cannot be empty.");

      return new ValidationResult(errors);
    }
  }
}
