using HitaxiApi.DTOs.Requests;
namespace HitaxiApi.Validators
{
    public class CarValidator
    {
        // Validate AddCarRequest
        public ValidationResult ValidateAddCarRequest(AddCarRequest request)
        {
            var errors = new List<string>();

            // Validate that TripId and Type are required fields for creating a car
            if (string.IsNullOrEmpty(request.TripId))
                errors.Add("Trip ID cannot be null or empty.");
            if (request.Type == default)
                errors.Add("Car type is required.");

            return new ValidationResult(errors);
        }

        // Validate EditCarRequest for partial updates (only non-null fields are updated)
        public ValidationResult ValidateEditCarRequest(AddCarRequest request)
        {
            var errors = new List<string>();

            // You can add validation rules here for the update scenario
            // For instance, ensure that the fields are valid if they are provided
            if (request.Type == default)
                errors.Add("Car type is invalid.");

            return new ValidationResult(errors);
        }
    }

    public class ValidationResult
    {
        public bool IsValid => !Errors.Any();
        public List<string> Errors { get; }

        public ValidationResult(List<string> errors)
        {
            Errors = errors ?? new List<string>();
        }
    }
}
