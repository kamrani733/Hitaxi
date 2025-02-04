using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

namespace HitaxiApi.Validators
{
    public class PolicyValidator
    {
      public ValidationResult ValidateEditPolicyRequest(string policyId, EditPolicyRequest request)
      {
        var errors = new List<string>();

        if (string.IsNullOrEmpty(policyId))
          errors.Add("Policy ID cannot be null or empty.");
        if (string.IsNullOrEmpty(request.Title))
          errors.Add("Title cannot be empty.");
        if (string.IsNullOrEmpty(request.Text))
          errors.Add("Text cannot be empty.");

        return new ValidationResult(errors);
      }

      public ValidationResult ValidateCreatePolicyRequest(CreatePolicyRequest request)
      {
        var errors = new List<string>();

        if (string.IsNullOrEmpty(request.Title))
          errors.Add("Title cannot be empty.");
        if (string.IsNullOrEmpty(request.Text))
          errors.Add("Text cannot be empty.");

        return new ValidationResult(errors);
      }
    }
}
