using HitaxiApi.DTOs.Requests;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;
using HitaxiApi.Validators;


namespace HitaxiApi.Services
{
    public class CarService : ICarService
    {
        private readonly ICarRepository _carRepository;
        private readonly CarValidator _carValidator;

        public CarService(CarValidator carValidator, ICarRepository carRepository)
        {
            _carRepository = carRepository ?? throw new ArgumentNullException(nameof(carRepository));
            _carValidator = carValidator;

        }

        public async Task<Car?> AddCarToTripAsync(AddCarRequest request)
        {
            var validationResult = _carValidator.ValidateEditCarRequest(request);
            if (!validationResult.IsValid)
            {
                throw new ArgumentException("Invalid car edit request.");
            }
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
