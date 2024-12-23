using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public class AddressService : IAddressService
{
    private readonly IAddressRepository _addressRepository;
    private readonly AddressValidator _addressValidator;

    public AddressService(IAddressRepository addressRepository, AddressValidator addressValidator)
    {
        _addressRepository = addressRepository;
        _addressValidator = addressValidator;
    }

    public async Task<List<UserSavedAddress>> GetAllSavedAddresses(string userId)
    {
        return await _addressRepository.GetAllSavedAddresses(userId);
    }

    public async Task<UserSavedAddress?> GetSavedAddressById(string savedAddressId)
    {
        return await _addressRepository.GetSavedAddressById(savedAddressId);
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

    public async Task<UserSavedAddress?> EditSavedAddress(
        string savedaddressId,
        EditAddressRequest request
    )
    {
        var validationResults = await _addressValidator.ValidateEditAddressRequest(request);
        if (validationResults.Any())
        {
            return null;
        }
        return await _addressRepository.EditSavedAddress(savedaddressId, request);
    }

    public async Task<bool> DeleteSavedAddress(string addressId)
    {
        return await _addressRepository.DeleteSavedAddress(addressId);
    }
}
