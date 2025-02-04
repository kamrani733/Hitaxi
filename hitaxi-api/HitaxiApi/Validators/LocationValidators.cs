using HitaxiApi.DTOs.Requests;
namespace HitaxiApi.Validators
{
  public class LocationValidator
  {
    public ValidationResult ValidateSendLocationRequest(SendLocationRequest request, string userId)
    {
      var errors = new List<string>();

      if (string.IsNullOrEmpty(userId)) errors.Add("User ID cannot be null or empty.");
      if (request.lat == null || request.lng == null) errors.Add("Location coordinates cannot be null.");

      return new ValidationResult(errors);
    }
  }
}
