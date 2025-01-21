// IAddressService.cs

using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;

public interface ICarService
{
    Task<PriceResponse?> CheckCarPrices(CarPriceRequest request);
    Task<Car?> AddCarToTripAsync(AddCarRequest request);
    Task<Car?> GetCarByTripIdAsync(string trip_id);
    Task<Car?> GetCarByIdAsync(string trip_id);
}
