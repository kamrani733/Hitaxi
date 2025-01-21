using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;


namespace HitaxiApi.Services
{
    public class CarService : ICarService
    {
        private readonly ICarRepository _carRepository;
        private readonly ITripRepository _tripRepository; // Assuming it exists

        public CarService(ICarRepository carRepository, ITripRepository tripRepository)
        {
            _carRepository = carRepository ?? throw new ArgumentNullException(nameof(carRepository));
            _tripRepository = tripRepository ?? throw new ArgumentNullException(nameof(tripRepository));
        }

        public async Task<Car?> AddCarToTripAsync(AddCarRequest request)
        {
            
            var car = new Car
            {
                TripId = request.TripId,
                CarType = request.Type,
                WeatherType = request.WeatherType
            };

            return await _carRepository.AddCarToTripAsync(car, request.TripId);
        }

        public async Task<PriceResponse?> CheckCarPrices(CarPriceRequest request)
        {
            return await _carRepository.GetPrices(request.TripId);
        }

        public async Task<Car?> GetCarByIdAsync(string id)
        {
            return await _carRepository.GetCarByIdAsync(id);
        }

        public async Task<Car?> GetCarByTripIdAsync(string tripId)
        {
            return await _carRepository.GetCarByTripIdAsync(tripId);
        }
    }
}
