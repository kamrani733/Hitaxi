// IAddressService.cs

using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface ICarRepository
{
    Task<Car?> AddCarToTripAsync(Car car, string tripId);
    Task<Car?> GetCarByTripIdAsync(string trip_id);
    Task<Car?> GetCarByIdAsync(string trip_id);
}
