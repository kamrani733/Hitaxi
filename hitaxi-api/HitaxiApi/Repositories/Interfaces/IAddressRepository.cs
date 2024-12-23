// IAddressRepository.cs
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IAddressRepository
{
    Task<List<UserSavedAddress>> GetAllSavedAddresses(string userId);
    Task<UserSavedAddress?> CreateSavedAddress(string userId, CreateAddressRequest request);
    Task<UserSavedAddress?> EditSavedAddress(string addressId, EditAddressRequest request);
    Task<UserSavedAddress?> GetSavedAddressById(string savedaddressId);
    Task<bool> DeleteSavedAddress(string addressId);
    Task<bool> IsDuplicatePlaceId(string placeId);
    Task<bool> IsDuplicateAddressName(string addressName);
}
