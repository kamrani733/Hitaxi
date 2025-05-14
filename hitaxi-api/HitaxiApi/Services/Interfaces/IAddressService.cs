// IAddressService.cs

using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Models.Dtos;

public interface IAddressService
{
    Task<City> CreateCity(AddCityRequest city);

    Task<Address?> CreateAddress(string userId, CreateAddressRequest request);
    Task<bool> DeleteCity(string cityId);
    Task<List<City>> GetAllCity();
    Task<List<UserSavedAddress>> GetUserAllSavedAddresses(string userId);

    Task<(List<UserSavedAddress> Addresses, int TotalCount)> GetAllSavedAddresses(
        string? userId,
        string? searchTerm,
        int pageNumber,
        int pageSize
    );
    Task<UserSavedAddress?> CreateSavedAddress(string userId, CreateAddressRequest request);
    Task<Address?> EditAddress(string addressId, EditAddressRequest request);
    Task<List<string?>> ValidateCreateAddressRequest(CreateAddressRequest request);
    Task<List<string?>> ValidateEditAddressRequest(EditAddressRequest request);
    Task<bool> DeleteAddress(string addressId);
    Task<Address?> GetAddressById(string addressId);
}
