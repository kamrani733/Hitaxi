using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Models.Dtos;
using MailKit.Search;
using Newtonsoft.Json;

public class AddressService : IAddressService
{
    private readonly IAddressRepository _addressRepository;
    private readonly AddressValidator _addressValidator;

    public AddressService(IAddressRepository addressRepository, AddressValidator addressValidator)
    {
        _addressRepository = addressRepository;
        _addressValidator = addressValidator;
    }

    public async Task<Address?> GetAddressById(string addressId)
    {
        return await _addressRepository.GetAddressById(addressId);
    }

    public async Task<(List<UserSavedAddress> Addresses, int TotalCount)> GetAllSavedAddresses(
        string? userId,
        string? searchTerm,
        int pageNumber,
        int pageSize
    )
    {
        return await _addressRepository.GetAllSavedAddresses(
            userId,
            searchTerm,
            pageNumber,
            pageSize
        );
    }

    public async Task<List<string?>> ValidateCreateAddressRequest(CreateAddressRequest request)
    {
        var validationResults = await _addressValidator.ValidateCreateAddressRequest(request);
        var errors = validationResults.Select(result => result.ErrorMessage).ToList();
        return errors;
    }

    public async Task<List<string?>> ValidateEditAddressRequest(EditAddressRequest request)
    {
        var validationResults = await _addressValidator.ValidateEditAddressRequest(request);
        var errors = validationResults.Select(result => result.ErrorMessage).ToList();
        return errors;
    }

    public async Task<Address?> CreateAddress(string userId, CreateAddressRequest request)
    {
        var validationResults = await _addressValidator.ValidateCreateAddressRequest(request);
        if (validationResults.Any()) // Check for validation failures
        {
            return null;
        }
        var address = new Address
        {
            AddressName = request.AddressName,
            PlaceId = request.PlaceId,
            AddressDetail = request.AddressDetail,
            Lat = request.Lat,
            Lng = request.Lng,
            UserId = userId,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow,
        };
        return await _addressRepository.CreateAddress(address);
    }

    public async Task<UserSavedAddress?> CreateSavedAddress(
        string userId,
        CreateAddressRequest request
    )
    {
        var validationResults = await _addressValidator.ValidateCreateAddressRequest(request);
        if (validationResults.Any()) // Check for validation failures
        {
            return null;
        }
        return await _addressRepository.CreateSavedAddress(userId, request);
    }

    public async Task<Address?> EditAddress(string savedaddressId, EditAddressRequest request)
    {
        var validationResults = await _addressValidator.ValidateEditAddressRequest(request);
        if (validationResults.Any())
        {
            return null;
        }
        return await _addressRepository.EditAddress(savedaddressId, request);
    }

    public async Task<bool> DeleteAddress(string addressId)
    {
        return await _addressRepository.SoftDeleteAddress(addressId);
    }

    public Task<City> CreateCity(AddCityRequest request)
    {
        var city = new City
        {
            Name = request.Name,
            DisplayName = request.DisplayName,
            Lat = request.Lat,
            Lon = request.Lon,
            BoundingBox = request.BoundingBox,
            GeoJson = JsonConvert.SerializeObject(request.GeoJson), // Store GeoJSON as a JSON string
        };
        return _addressRepository.AddCityAsync(city);
    }

    public async Task<List<City>> GetAllCity()
    {
        return await _addressRepository.GetAllCity();
    }

    public async Task<bool> DeleteCity(string cityId)
    {
        return await _addressRepository.DeleteCity(cityId);
    }

    public async Task<List<UserSavedAddress>> GetUserAllSavedAddresses(string userId)
    {
        return await _addressRepository.GetUserAllSavedAddresses(userId);
    }
}
