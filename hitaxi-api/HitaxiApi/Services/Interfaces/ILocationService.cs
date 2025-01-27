// IAddressService.cs

using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface ILocationService
{
  Task<Location?> GetUserLastAsync(string userId);
  Task<Location?> GetTripLastAsync(string userId);

  Task<Location> SendLocation(SendLocationRequest request, string userId);
}
