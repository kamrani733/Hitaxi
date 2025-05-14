// IAddressRepository.cs
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IAddressRepository
{
    Task<Address?> CreateAddress(Address address);
    Task<City> AddCityAsync(City city);
    Task<(List<UserSavedAddress> Addresses, int TotalCount)> GetAllSavedAddresses(
        string? userId,
        string? searchTerm,
        int pageNumber,
        int pageSize
    );
    Task<List<UserSavedAddress>> GetUserAllSavedAddresses(string userId);

    Task<UserSavedAddress?> CreateSavedAddress(string userId, CreateAddressRequest request);
    Task<Address?> EditAddress(string addressId, EditAddressRequest request);
    Task<bool> DeleteAddress(string addressId);
    Task<bool> IsDuplicateAddressName(string addressName);
    Task<Address?> GetAddressById(string addressId);
    Task<bool> SoftDeleteAddress(string addressId);
    Task<bool> DeleteCity(string cityId);
    Task<List<City>> GetAllCity();
}
