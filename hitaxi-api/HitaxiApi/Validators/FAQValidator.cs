using HitaxiApi.DTOs.Requests;
namespace HitaxiApi.Validators
{
  public class FAQValidator
  {
    public ValidationResult ValidateEditFAQRequest(string faqId, EditFAQRequest request)
    {
      var errors = new List<string>();

      if (string.IsNullOrEmpty(faqId))
        errors.Add("FAQ ID cannot be null or empty.");
      if (string.IsNullOrEmpty(request.Question))
        errors.Add("Question cannot be empty.");
      if (string.IsNullOrEmpty(request.Answer))
        errors.Add("Answer cannot be empty.");

      return new ValidationResult(errors);
    }

    public ValidationResult ValidateCreateFAQRequest(CreateFAQRequest request)
    {
      var errors = new List<string>();

      if (string.IsNullOrEmpty(request.Question))
        errors.Add("Question cannot be empty.");
      if (string.IsNullOrEmpty(request.Answer))
        errors.Add("Answer cannot be empty.");

      return new ValidationResult(errors);
    }
  }
}
