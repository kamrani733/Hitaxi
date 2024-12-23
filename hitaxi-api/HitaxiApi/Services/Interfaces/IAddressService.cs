// IAddressService.cs

using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IAddressService
{
    Task<List<UserSavedAddress>> GetAllSavedAddresses(string userId);
    Task<UserSavedAddress?> CreateSavedAddress(string userId, CreateAddressRequest request);
    Task<UserSavedAddress?> EditSavedAddress(string addressId, EditAddressRequest request);
    Task<UserSavedAddress?> GetSavedAddressById(string savedaddressId);
    Task<List<string?>> ValidateCreateAddressRequest(CreateAddressRequest request);

    Task<List<string?>> ValidateEditAddressRequest(EditAddressRequest request);

    Task<bool> DeleteSavedAddress(string addressId);
}
