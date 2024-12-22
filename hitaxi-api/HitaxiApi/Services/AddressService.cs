using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;
using System.Linq;
using System.Threading.Tasks;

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

    public async Task<UserSavedAddress?> CreateSavedAddress(string userId, CreateAddressRequest request)
    {
        var validationResults = _addressValidator.ValidateCreateAddressRequest(request);
        if (validationResults.Any())
        {
            return null;
        }

        return await _addressRepository.CreateSavedAddress(userId, request);
    }

    public async Task<UserSavedAddress?> EditSavedAddress(string savedaddressId, EditAddressRequest request)
    {
        var validationResults = _addressValidator.ValidateEditAddressRequest(request);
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
