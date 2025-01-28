using HitaxiApi.DTOs.Requests;

namespace HitaxiApi.Validators
{
    public class PromoValidator
    {
        public ValidationResult ValidatePromoRequest(PromoRequest request)
        {
            var errors = new List<string>();

            if (string.IsNullOrEmpty(request.Code))
                errors.Add("Promo code is required.");

            if (request.OffPercentage == 0)
                errors.Add("OffPercentage is required.");

            if (request.UsageCount == 0)
                errors.Add("UsageCount is required.");

            if (request.StartAt <= DateTime.UtcNow)
                errors.Add("Promo StartAt date must be in the future.");

            if (request.ExpireAt <= DateTime.UtcNow)
                errors.Add("Promo expiration date must be in the future.");

            return new ValidationResult(errors);
        }
    }
}
