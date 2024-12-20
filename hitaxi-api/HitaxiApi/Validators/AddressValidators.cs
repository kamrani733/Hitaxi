using System.ComponentModel.DataAnnotations;

public class LatitudeLongitudeAttribute : ValidationAttribute
{
    protected override ValidationResult? IsValid(object? value, ValidationContext validationContext)
    {
        if (value is string strValue)
        {
            if (decimal.TryParse(strValue, out _))
            {
                return ValidationResult.Success;
            }
            else
            {
                return new ValidationResult($"{validationContext.DisplayName} must be a valid numeric value.");
            }
        }
        return new ValidationResult($"{validationContext.DisplayName} is invalid.");
    }
}
