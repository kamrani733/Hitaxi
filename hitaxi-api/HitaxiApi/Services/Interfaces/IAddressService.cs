// IAddressService.cs

using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

public interface IAddressService
{
    Task<List<UserSavedAddress>> GetAllSavedAddresses(string userId);
    Task<UserSavedAddress?> CreateSavedAddress(string userId, CreateAddressRequest request);
    Task<UserSavedAddress?> EditSavedAddress(string addressId, EditAddressRequest request);
    Task<bool> DeleteSavedAddress(string addressId);
}
