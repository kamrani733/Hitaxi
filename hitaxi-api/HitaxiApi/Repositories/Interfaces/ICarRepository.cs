// IAddressService.cs

using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;

public interface ICarRepository
{
    Task<PriceResponse?> GetPrices(string TripId);
    Task<Car?> AddCarToTripAsync(Car car, string tripId);
    Task<Car?> GetCarByTripIdAsync(string trip_id);
    Task<Car?> GetCarByIdAsync(string trip_id);
}
