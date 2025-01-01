// IAddressService.cs

using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface ICarService
{
    Task<Car?> AddCarToTripAsync(AddCarRequest request);
    Task<Car?> GetCarByTripIdAsync(string trip_id);
    Task<Car?> GetCarByIdAsync(string trip_id);
}
