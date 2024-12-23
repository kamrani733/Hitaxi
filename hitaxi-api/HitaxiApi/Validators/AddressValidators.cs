// AddressValidators.cs
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using HitaxiApi.DTOs.Auth;
using HitaxiApi.DTOs.Requests;
using Microsoft.AspNetCore.Identity;

public class AddressValidator
{
    private readonly IAddressRepository _addressRepository;

    public AddressValidator(IAddressRepository addressRepository)
    {
        _addressRepository = addressRepository;
    }

    public async Task<List<ValidationResult>> ValidateCreateAddressRequest(
        CreateAddressRequest request
    )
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
        else if (await _addressRepository.IsDuplicatePlaceId(request.PlaceId))
        {
            results.Add(new ValidationResult("Place ID already exists.", new[] { "PlaceId" }));
        }

        // Validate AddressDetail
        if (string.IsNullOrWhiteSpace(request.AddressDetail))
        {
            results.Add(
                new ValidationResult("Address Detail is required.", new[] { "AddressDetail" })
            );
        }

        // Validate Lat and Lng
        if (
            string.IsNullOrWhiteSpace(request.Lat)
            || !decimal.TryParse(request.Lat, out var lat)
            || lat < -90
            || lat > 90
        )
        {
            results.Add(
                new ValidationResult(
                    "Latitude must be a numeric value between -90 and 90.",
                    new[] { "Lat" }
                )
            );
        }

        if (
            string.IsNullOrWhiteSpace(request.Lng)
            || !decimal.TryParse(request.Lng, out var lng)
            || lng < -180
            || lng > 180
        )
        {
            results.Add(
                new ValidationResult(
                    "Longitude must be a numeric value between -180 and 180.",
                    new[] { "Lng" }
                )
            );
        }

        // Check for duplicate AddressName
        if (await _addressRepository.IsDuplicateAddressName(request.AddressName))
        {
            results.Add(
                new ValidationResult("Address Name already exists.", new[] { "AddressName" })
            );
        }

        return results;
    }

    public async Task<List<ValidationResult>> ValidateEditAddressRequest(EditAddressRequest request)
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
        else if (await _addressRepository.IsDuplicatePlaceId(request.PlaceId))
        {
            results.Add(new ValidationResult("Place ID already exists.", new[] { "PlaceId" }));
        }

        // Validate AddressDetail
        if (string.IsNullOrWhiteSpace(request.AddressDetail))
        {
            results.Add(
                new ValidationResult("Address Detail is required.", new[] { "AddressDetail" })
            );
        }

        // Validate Lat and Lng
        if (!decimal.TryParse(request.Lat, out var lat) || lat < -90 || lat > 90)
        {
            results.Add(
                new ValidationResult(
                    "Latitude must be a numeric value between -90 and 90.",
                    new[] { "Lat" }
                )
            );
        }

        if (!decimal.TryParse(request.Lng, out var lng) || lng < -180 || lng > 180)
        {
            results.Add(
                new ValidationResult(
                    "Longitude must be a numeric value between -180 and 180.",
                    new[] { "Lng" }
                )
            );
        }

        return results;
    }
}
