using System;
using System.ComponentModel.DataAnnotations;

public class LatitudeLongitudeAttribute : ValidationAttribute
{
    private readonly bool _isLatitude;

    public LatitudeLongitudeAttribute(bool isLatitude)
    {
        _isLatitude = isLatitude;
    }

    protected override ValidationResult? IsValid(object? value, ValidationContext validationContext)
    {
        // Check for null or empty value
        if (value == null || string.IsNullOrWhiteSpace(value.ToString()))
        {
            return new ValidationResult($"{validationContext.DisplayName} is required and cannot be null or empty.");
        }

        // Try to convert the value to a float
        if (value is string strValue && float.TryParse(strValue, out var numericValue))
        {
            // Validate latitude (between -90 and 90) or longitude (between -180 and 180)
            if (_isLatitude && numericValue >= -90 && numericValue <= 90)
                return ValidationResult.Success;
            else if (!_isLatitude && numericValue >= -180 && numericValue <= 180)
                return ValidationResult.Success;
            else
                return new ValidationResult($"{validationContext.DisplayName} is out of range.");
        }

        return new ValidationResult($"{validationContext.DisplayName} must be a valid numeric value.");
    }
}
