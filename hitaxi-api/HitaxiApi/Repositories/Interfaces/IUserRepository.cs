using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;

public interface IUserRepository
{

    Task<bool> UpdateHeartbeat(User user);

}
