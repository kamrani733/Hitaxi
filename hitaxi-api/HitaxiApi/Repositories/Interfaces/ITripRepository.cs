using HitaxiApi.Models;

public interface ITripRepository
    {
        Task<Trip?> GetByIdAsync(string tripId);
        Task<IEnumerable<Trip>> GetAllByUserIdAsync(string userId);
        Task<Trip> CreateAsync(Trip trip);
        Task<Trip> UpdateAsync(Trip trip);
        Task DeleteAsync(string tripId);
    }
