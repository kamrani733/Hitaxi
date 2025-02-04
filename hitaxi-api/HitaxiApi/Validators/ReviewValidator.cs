using HitaxiApi.DTOs.Requests;

namespace HitaxiApi.Validators
{
    public class ReviewValidator
    {
        public ValidationResult ValidateCreateUserReviewRequest(CreateUserReviewRequest request)
        {
            var errors = new List<string>();

            if (string.IsNullOrEmpty(request.TripId))
                errors.Add("Trip ID is required.");

            if (request.Score < 0 || request.Score > 5)
                errors.Add("Score must be between 0 and 5.");

            return new ValidationResult(errors);
        }

        public ValidationResult ValidateCreateDriverReviewRequest(CreateDriverReviewRequest request)
        {
            var errors = new List<string>();

            if (string.IsNullOrEmpty(request.TripId))
                errors.Add("Trip ID is required.");

            if (request.Score < 0 || request.Score > 5)
                errors.Add("Score must be between 0 and 5.");

            return new ValidationResult(errors);
        }
    }
}
