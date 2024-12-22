// AddressValidators.cs
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using Microsoft.AspNetCore.Identity;
using System.ComponentModel.DataAnnotations;
using System.Collections.Generic;

public class AddressValidator
{
    public List<ValidationResult> ValidateCreateAddressRequest(CreateAddressRequest request)
    {
        var results = new List<ValidationResult>();

        // Validate AddressName
        if (string.IsNullOrWhiteSpace(request.AddressName))
        {
            results.Add(new ValidationResult("Address Name is required.", new[] { "AddressName" }));
        }

        // Validate PlaceId
        if (string.IsNullOrWhiteSpace(request.PlaceId))
        {
            results.Add(new ValidationResult("Place ID is required.", new[] { "PlaceId" }));
        }


        // Validate AddressDetail
        if (string.IsNullOrWhiteSpace(request.AddressDetail))
        {
            results.Add(new ValidationResult("Address Detail is required.", new[] { "AddressDetail" }));
        }

        return results;
    }

    public List<ValidationResult> ValidateEditAddressRequest(EditAddressRequest request)
    {
        var results = new List<ValidationResult>();

        // Validate AddressName
        if (string.IsNullOrWhiteSpace(request.AddressName))
        {
            results.Add(new ValidationResult("Address Name is required.", new[] { "AddressName" }));
        }

        // Validate AddressDetail
        if (string.IsNullOrWhiteSpace(request.AddressDetail))
        {
            results.Add(new ValidationResult("Address Detail is required.", new[] { "AddressDetail" }));
        }

        return results;
    }
}
