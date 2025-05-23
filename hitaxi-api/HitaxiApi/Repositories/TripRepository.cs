using Hangfire;
using HitaxiApi.Data;
using HitaxiApi.DTOs.Responses;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

namespace HitaxiApi.Repositories
{
    public class TripRepository : ITripRepository
    {
        private readonly ApplicationDbContext _context;

        private readonly ILogger<TripRepository> _logger;
        private readonly IDriverSearchService _driverSearchService;

        public TripRepository(
            ApplicationDbContext context,
            ILogger<TripRepository> logger,
            IServiceProvider serviceProvider,
            IDriverSearchService driverSearchService
        )
        {
            _context = context;
            _logger = logger;
            _driverSearchService = driverSearchService;
        }

        public async Task CleanupOldRequestsAsync()
        {
            if (_context.Trips == null || _context.TripQuests == null)
                throw new InvalidOperationException("Trips or TripQuests set cannot be null.");

            // Fetch outdated trips that are in 'NotFoundDriver' or 'Pending' status
            var outdatedTrips = await _context
                .Trips.Where(t =>
                    t.Status == TripStatus.NotFoundDriver || t.Status == TripStatus.Canceled
                )
                .ToListAsync();

            // Fetch the associated TripQuests for the outdated trips
            var outdatedTripIds = outdatedTrips.Select(t => t.Id).ToList();
            var outdatedQuests = await _context
                .TripQuests.Where(q => outdatedTripIds.Contains(q.TripId))
                .ToListAsync();
            _context.Trips.RemoveRange(outdatedTrips);

            // Remove the associated TripQuests
            _context.TripQuests.RemoveRange(outdatedQuests);

            // Update the trips and remove the trip quests
            await _context.SaveChangesAsync();
        }

        public async Task DeleteTripAsync(string tripId)
        {
            if (_context.TripPromos == null || _context.Trips == null || _context.Locations == null)
                throw new InvalidOperationException("DbSet cannot be null.");

            // Delete related TripPromos
            var tripPromos = _context.TripPromos.Where(tp => tp.TripId == tripId).ToList();
            if (tripPromos.Any())
            {
                _context.TripPromos.RemoveRange(tripPromos);
                await _context.SaveChangesAsync();
            }

            // Delete related Locations
            var locations = _context.Locations.Where(l => l.TripId == tripId).ToList();
            if (locations.Any())
            {
                _context.Locations.RemoveRange(locations);
                await _context.SaveChangesAsync();
            }

            // Delete the Trip
            var trip = await _context.Trips.FindAsync(tripId);
            if (trip != null)
            {
                _context.Trips.Remove(trip);
                await _context.SaveChangesAsync();
            }
        }

        public async Task<Trip?> UpdateAsync(Trip trip)
        {
            if (_context.Trips == null || _context.DriverProfiles == null)
                throw new InvalidOperationException("Trips set cannot be null.");

            // Retrieve the existing trip
            var existingTrip = await _context.Trips.FindAsync(trip.Id);
            if (existingTrip == null)
                return null; // Return null if the trip is not found

            // Check if the trip status is being updated to Completed
            if (trip.Status == TripStatus.Completed)
            {
                // Only mark for completion here
                trip.FinshedAt = DateTime.UtcNow;

                // Enqueue background processing
                BackgroundJob.Enqueue<ITripCompletionService>(s =>
                    s.FinalizeTripCompletion(trip.Id)
                );
            }

            // Update the trip
            _context.Trips.Update(trip);
            await _context.SaveChangesAsync();
            if (trip.Status == TripStatus.SearchingForDriver)
            {
                _logger.LogInformation("********* Starting Search For Driver **********");
                await _driverSearchService.StartDriverSearch(trip.Id, DateTime.UtcNow);
            }
            return trip; // Ensure a Trip object is returned
        }

        public async Task<Trip?> GetByIdAsync(string tripId)
        {
            if (_context.Trips == null)
                throw new InvalidOperationException("Trips set cannot be null.");

            return await _context
                .Trips.Include(t => t.Car) // Include the related Car entity
                .FirstOrDefaultAsync(t => t.Id == tripId);
        }

        public async Task<TripResponse?> GetFullTripByIdAsync(string tripId)
        {
            if (_context.Trips == null)
                throw new InvalidOperationException("Trips set or Promos set cannot be null.");

            // Fetch the trip with its basic details
            var trip = await _context.Trips.FirstOrDefaultAsync(t => t.Id == tripId);

            if (trip == null)
                return null;

            // Map the Trip to the TripResponse, including the Promos list
            var tripResponse = TripResponse.MapToDto(trip);
            return tripResponse;
        }

        public async Task<IEnumerable<TripResponse>> GetAllTripsByUserIdAsync(
            string userId,
            int pageNumber,
            int pageSize
        )
        {
            // Ensure that the necessary DbSet properties are not null.
            if (
                _context.Trips == null
                || _context.TripPromos == null
                || _context.Promos == null
                || _context.DriverProfiles == null
                || _context.Vehicles == null
                || _context.Users == null
            )
            {
                throw new InvalidOperationException("Required database sets cannot be null.");
            }

            // Step 1: Retrieve only the paged Trip IDs.
            var pagedTripIds = await _context
                .Trips.Where(t =>
                    (t.UserId == userId || t.DriverId == userId)
                    && !t.IsDeleted
                    && t.Status != TripStatus.NotFoundDriver
                )
                .OrderByDescending(t => t.CreatedAt) // Ensure CreatedAt exists and is properly indexed.
                .Select(t => t.Id)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            if (!pagedTripIds.Any())
                return Enumerable.Empty<TripResponse>();

            // Step 2: Retrieve detailed data for only the paged trips.
            var tripsWithDetails = await (
                from trip in _context.Trips
                where pagedTripIds.Contains(trip.Id)
                join tripPromo in _context.TripPromos
                    on trip.Id equals tripPromo.TripId
                    into tripPromoGroup
                from tripPromo in tripPromoGroup.DefaultIfEmpty()
                join promo in _context.Promos on tripPromo.PromoId equals promo.Id into promoGroup
                from promo in promoGroup.DefaultIfEmpty()
                join driverProfile in _context.DriverProfiles
                    on trip.DriverId equals driverProfile.UserId
                    into dpGroup
                from driverProfile in dpGroup.DefaultIfEmpty()
                join vehicle in _context.Vehicles
                    on driverProfile.Id equals vehicle.DriverId
                    into vehicleGroup
                from vehicle in vehicleGroup.DefaultIfEmpty()
                join user in _context.Users on trip.UserId equals user.Id into userGroup
                from user in userGroup.DefaultIfEmpty()
                join driverUser in _context.Users
                    on trip.DriverId equals driverUser.Id
                    into driverUserGroup
                from driverUser in driverUserGroup.DefaultIfEmpty()
                select new
                {
                    trip,
                    PromoCode = promo != null ? promo.Code : null,
                    Vehicle = vehicle,
                    UserProfileImgUrl = user != null ? user.ProfileImageUrl : null,
                    UserFirstName = user != null ? user.FirstName : null,
                    UserLastName = user != null ? user.LastName : null,
                    DriverImgProfile = driverUser != null ? driverUser.ProfileImageUrl : null,
                    DriverFirstName = driverProfile != null ? driverProfile.User.FirstName : null,
                    DriverLastName = driverProfile != null ? driverProfile.User.LastName : null,
                }
            ).ToListAsync();

            if (!tripsWithDetails.Any())
                return Enumerable.Empty<TripResponse>();

            // Step 3: Group the results by trip and map to your TripResponse DTO.
            var tripResponses = tripsWithDetails
                .GroupBy(x => x.trip.Id)
                .Select(group =>
                {
                    var firstRecord = group.First();
                    var trip = firstRecord.trip;
                    var promoCodes = group
                        .Where(x => x.PromoCode != null)
                        .Select(x => x.PromoCode)
                        .Distinct()
                        .ToList();

                    var tripResponse = TripResponse.MapToDto(trip);
                    tripResponse.Promos = promoCodes;
                    tripResponse.UserName =
                        $"{firstRecord.UserFirstName} {firstRecord.UserLastName}";
                    tripResponse.UserProfileImgUrl = firstRecord.UserProfileImgUrl;
                    tripResponse.DriverName = string.Join(
                        " ",
                        new[] { firstRecord.DriverFirstName, firstRecord.DriverLastName }.Where(s =>
                            !string.IsNullOrEmpty(s)
                        )
                    );
                    tripResponse.DriverProfileImgUrl = firstRecord.DriverImgProfile;
                    if (firstRecord.Vehicle != null)
                    {
                        tripResponse.CarModel = firstRecord.Vehicle.Model;
                        tripResponse.PlateNumber = firstRecord.Vehicle.PlateNum;
                    }
                    return tripResponse;
                })
                .OrderByDescending(x => x.CreatedAt) // <-- Sort the final list here.
                .ToList();

            return tripResponses;
        }

        public async Task DeletePendingTripsAsync(string userId)
        {
            // Fetch all pending trips for the given user
            if (_context.Trips == null || _context.TripPromos == null)
                throw new InvalidOperationException("Trips set cannot be null.");

            var pendingTrips = await _context
                .Trips.Where(t =>
                    t.UserId == userId && t.Status == TripStatus.Pending && !t.IsDeleted
                )
                .ToListAsync();

            if (pendingTrips.Any())
            {
                // First, remove the related TripPromos for these trips
                var tripIds = pendingTrips.Select(t => t.Id).ToList();
                var tripPromos = _context
                    .TripPromos.Where(tp => tripIds.Contains(tp.TripId))
                    .ToList();

                if (tripPromos.Any())
                {
                    _context.TripPromos.RemoveRange(tripPromos); // Remove related TripPromos
                    await _context.SaveChangesAsync(); // Save the changes
                }

                // Now, remove the pending trips themselves
                _context.Trips.RemoveRange(pendingTrips); // Remove trips from the database
                await _context.SaveChangesAsync(); // Save the changes
            }
        }

        public async Task<Trip?> CreateAsync(Trip trip, string userId)
        {
            if (_context.Trips == null)
                throw new InvalidOperationException("Trips set cannot be null.");
            // await CleanupOldRequestsAsync();
            var trips = await _context
                .Trips.Where(t =>
                    t.UserId == userId
                    && !t.IsDeleted
                    && (
                        t.Status == TripStatus.InProgress
                        || t.Status == TripStatus.Started
                        || t.Status == TripStatus.SearchingForDriver
                    )
                )
                .ToListAsync();
            if (trips.Any())
                return null;

            //Delte prev pendin
            await DeletePendingTripsAsync(userId);

            _context.Trips.Add(trip);
            await _context.SaveChangesAsync();
            return trip;
        }

        public async Task DeleteAsync(string tripId)
        {
            var trip = await GetByIdAsync(tripId);
            if (trip != null)
            {
                if (_context.Trips == null)
                    throw new InvalidOperationException("Trips set cannot be null.");

                _context.Trips.Remove(trip);
                await _context.SaveChangesAsync();
            }
        }

        public async Task DeleteSoftTrip(string tripId)
        {
            if (_context.Trips == null)
                throw new InvalidOperationException("Trips set cannot be null.");

            var trip = await _context.Trips.FindAsync(tripId);
            if (trip == null)
                throw new KeyNotFoundException("Trip not found.");

            trip.IsDeleted = true;
            trip.DeletedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();
        }

        public async Task<TripPromo?> AddPromoToTrip(TripPromo tripPromo)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                // Create a new trip promo

                if (_context.TripPromos == null || _context.Promos == null)
                    throw new InvalidOperationException("TripPromos is not initialized.");
                var promoExists = await _context.Promos.AnyAsync(p => p.Id == tripPromo.PromoId);
                if (!promoExists)
                {
                    throw new InvalidOperationException(
                        $"Promo with ID {tripPromo.PromoId} does not exist."
                    );
                }

                _context.TripPromos.Add(tripPromo);
                await _context.SaveChangesAsync();
                // Commit the transaction
                await transaction.CommitAsync();
                return tripPromo;
            }
            catch (Exception)
            {
                // Rollback transaction in case of error
                await transaction.RollbackAsync();
                throw; // Re-throw the exception to propagate it
            }
        }

        public async Task<CancelTrip> CancelTripAsync(CancelTrip cancelTrip)
        {
            using var transaction = await _context.Database.BeginTransactionAsync();

            try
            {
                // Create a new trip promo

                if (_context.CancelTrips == null)
                    throw new InvalidOperationException("CancelTrips is not initialized.");

                _context.CancelTrips.Add(cancelTrip);
                await _context.SaveChangesAsync();
                // Commit the transaction
                await transaction.CommitAsync();
                return cancelTrip;
            }
            catch (Exception)
            {
                // Rollback transaction in case of error
                await transaction.RollbackAsync();
                throw; // Re-throw the exception to propagate it
            }
        }

        public async Task<List<TripQuestResponse>> GetDriverTripQuestsAsync(string userId)
        {
            if (_context.TripQuests == null)
                throw new InvalidOperationException(
                    "Trips set, TripPromos set, or Promos set cannot be null."
                );

            // Fetch trips with valid quest status
            var validTripQuests = await _context
                .TripQuests.Where(tq =>
                    tq.DriverId == userId && tq.QuestStatus == QuestStatus.Valid
                )
                .Include(tq => tq.Trip)
                .ThenInclude(t => t.User) // This loads the User related to the Trip
                .ToListAsync();

            if (validTripQuests == null || !validTripQuests.Any())
                return new List<TripQuestResponse>(); // Return an empty list if no trips found for the user

            // Initialize a list to store trip responses with promos
            var tripResponses = new List<TripQuestResponse>();

            // For each trip quest, check the trip status
            foreach (var tripQuest in validTripQuests)
            {
                if (tripQuest.Trip.Status != TripStatus.SearchingForDriver)
                {
                    // If the trip status is not "searching for driver," invalidate the quest
                    tripQuest.QuestStatus = QuestStatus.NotValid;
                    _context.TripQuests.Update(tripQuest);
                }
                else
                {
                    // Map the Trip to the TripResponse, including the Promos list
                    var tripResponse = TripQuestResponse.MapToDto(tripQuest.Trip);
                    // Add the trip response to the list
                    tripResponses.Add(tripResponse);
                }
            }

            // Save changes to the database
            await _context.SaveChangesAsync();

            return tripResponses;
        }

        public async Task UpdateInvalidQuestStatusesAsync()
        {
            if (_context.Trips == null || _context.TripQuests == null)
                throw new InvalidOperationException("Trips or TripQuests cannot be null.");

            // Fetch all trip quests with valid status
            var validTripQuests = await _context
                .TripQuests.Where(tq => tq.QuestStatus == QuestStatus.Valid)
                .ToListAsync();

            // Iterate through each trip quest and check the associated trip status
            foreach (var tripQuest in validTripQuests)
            {
                var trip = await _context
                    .Trips.Where(t => t.Id == tripQuest.TripId)
                    .FirstOrDefaultAsync();

                if (trip != null && trip.Status != TripStatus.SearchingForDriver)
                {
                    // If trip status is not SearchingForDriver, invalidate the quest
                    tripQuest.QuestStatus = QuestStatus.NotValid;

                    _context.TripQuests.Update(tripQuest);
                }
            }

            // Save changes to the database
            await _context.SaveChangesAsync();
        }

        public async Task<Trip?> AcceptTripQuest(string tripId, string userId)
        {
            if (
                _context.Trips == null
                || _context.TripQuests == null
                || _context.DriverProfiles == null
                || _context.Promos == null
            )
                throw new InvalidOperationException(
                    "Trips set, TripPromos set, or Promos set cannot be null."
                );

            // Fetch the Trip based on tripId (assuming the Trip object exists in the Trips table)
            var trip = await _context.Trips.Where(t => t.Id == tripId).FirstOrDefaultAsync();

            if (trip == null)
                throw new InvalidOperationException("Trip not found.");

            if (trip.Status != TripStatus.SearchingForDriver)
                throw new InvalidOperationException("Trip is not available.");

            // Fetch the TripQuest based on the tripId and userId (assuming one quest per trip and user)
            var tripQuest = await _context
                .TripQuests.Where(tq => tq.TripId == tripId && tq.DriverId == userId)
                .FirstOrDefaultAsync();

            if (tripQuest == null)
                return null;
            var driverProfile = await _context.DriverProfiles.FirstOrDefaultAsync(dp =>
                dp.UserId == userId
            );
            if (driverProfile == null)
            {
                return null;
            }
            driverProfile.NumTrips = driverProfile.NumTrips + 1;

            tripQuest.QuestStatus = QuestStatus.NotValid;
            trip.DriverId = userId;
            trip.Status = TripStatus.InProgress;
            trip.StartedAt = DateTime.UtcNow;
            _context.Trips.Update(trip);
            _context.TripQuests.Update(tripQuest);
            _context.DriverProfiles.Update(driverProfile);

            await _context.SaveChangesAsync();

            return trip; // Return the Trip object
        }

        public async Task<TripHistoryPagedResponse> GetUserTripHistoryAsync(
            string userId,
            int pageNumber,
            int pageSize,
            int? status
        )
        {
            {
                // Ensure that the necessary DbSet properties are not null.
                if (
                    _context.Trips == null
                    || _context.TripPromos == null
                    || _context.Promos == null
                    || _context.DriverProfiles == null
                    || _context.Vehicles == null
                    || _context.Users == null
                )
                {
                    throw new InvalidOperationException("Required database sets cannot be null.");
                }

                // Step 1: Build the base query with your filtering criteria.
                var baseQuery = _context.Trips.Where(t =>
                    (t.UserId == userId || t.DriverId == userId)
                    && !t.IsDeleted
                    && (
                        status != null
                            ? t.Status == (TripStatus)status
                            : (
                                t.Status != TripStatus.Pending
                                && t.Status != TripStatus.NotFoundDriver
                            )
                    )
                );

                // Get the total count of trips that match the criteria.
                var totalCount = await baseQuery.CountAsync();
                // Step 1: Retrieve only the paged Trip IDs.
                var pagedTripIds = await _context
                    .Trips.Where(t =>
                        (t.UserId == userId || t.DriverId == userId)
                        && !t.IsDeleted
                        && (
                            status != null
                                ? t.Status == (TripStatus)status
                                : (
                                    t.Status != TripStatus.Pending
                                    && t.Status != TripStatus.NotFoundDriver
                                )
                        )
                    )
                    .OrderByDescending(t => t.CreatedAt) // Ensure CreatedAt exists and is properly indexed.
                    .Select(t => t.Id)
                    .Skip((pageNumber - 1) * pageSize)
                    .Take(pageSize)
                    .ToListAsync();

                if (!pagedTripIds.Any())
                    return new TripHistoryPagedResponse();

                // Step 2: Retrieve detailed data for only the paged trips.
                var tripsWithDetails = await (
                    from trip in _context.Trips
                    where pagedTripIds.Contains(trip.Id)
                    join tripPromo in _context.TripPromos
                        on trip.Id equals tripPromo.TripId
                        into tripPromoGroup
                    from tripPromo in tripPromoGroup.DefaultIfEmpty()
                    join promo in _context.Promos
                        on tripPromo.PromoId equals promo.Id
                        into promoGroup
                    from promo in promoGroup.DefaultIfEmpty()
                    join driverProfile in _context.DriverProfiles
                        on trip.DriverId equals driverProfile.UserId
                        into dpGroup
                    from driverProfile in dpGroup.DefaultIfEmpty()
                    join vehicle in _context.Vehicles
                        on driverProfile.Id equals vehicle.DriverId
                        into vehicleGroup
                    from vehicle in vehicleGroup.DefaultIfEmpty()
                    join user in _context.Users on trip.UserId equals user.Id into userGroup
                    from user in userGroup.DefaultIfEmpty()
                    join driverUser in _context.Users
                        on trip.DriverId equals driverUser.Id
                        into driverUserGroup
                    from driverUser in driverUserGroup.DefaultIfEmpty()
                    select new
                    {
                        trip,
                        PromoCode = promo != null ? promo.Code : null,
                        Vehicle = vehicle,
                        UserProfileImgUrl = user != null ? user.ProfileImageUrl : null,
                        UserFirstName = user != null ? user.FirstName : null,
                        UserLastName = user != null ? user.LastName : null,
                        DriverImgProfile = driverUser != null ? driverUser.ProfileImageUrl : null,
                        DriverFirstName = driverProfile != null
                            ? driverProfile.User.FirstName
                            : null,
                        DriverLastName = driverProfile != null ? driverProfile.User.LastName : null,
                    }
                ).ToListAsync();

                if (!tripsWithDetails.Any())
                    return new TripHistoryPagedResponse();

                // Step 3: Group the results by trip and map to your TripResponse DTO.
                var tripResponses = tripsWithDetails
                    .GroupBy(x => x.trip.Id)
                    .Select(group =>
                    {
                        var firstRecord = group.First();
                        var trip = firstRecord.trip;
                        var promoCodes = group
                            .Where(x => x.PromoCode != null)
                            .Select(x => x.PromoCode)
                            .Distinct()
                            .ToList();

                        var tripResponse = TripHistoryResponse.MapToDto(trip);
                        tripResponse.Promos = promoCodes;
                        tripResponse.UserName =
                            $"{firstRecord.UserFirstName} {firstRecord.UserLastName}";
                        tripResponse.UserProfileImgUrl = firstRecord.UserProfileImgUrl;
                        tripResponse.DriverName = string.Join(
                            " ",
                            new[] { firstRecord.DriverFirstName, firstRecord.DriverLastName }.Where(
                                s => !string.IsNullOrEmpty(s)
                            )
                        );
                        tripResponse.DriverProfileImgUrl = firstRecord.DriverImgProfile;
                        if (firstRecord.Vehicle != null)
                        {
                            tripResponse.CarModel = firstRecord.Vehicle.Model;
                            tripResponse.PlateNumber = firstRecord.Vehicle.PlateNum;
                        }
                        return tripResponse;
                    })
                    .OrderByDescending(x => x.CreatedAt) // <-- Sort the final list here.
                    .ToList();
                return new TripHistoryPagedResponse
                {
                    Trips = tripResponses,
                    TotalCount = totalCount,
                };
            }
        }

        public async Task<(List<TripResponse> Trips, int TotalCount)> GetAllTripsWithCount(
            int pageNumber,
            int pageSize,
            DateTime? startDate,
            DateTime? endDate,
            int? status,
            int? rate,
            int? tripType,
            string? userId
        )
        {
            if (
                _context.Trips == null
                || _context.TripPromos == null
                || _context.Promos == null
                || _context.DriverProfiles == null
                || _context.Vehicles == null
                || _context.Users == null
                || _context.Addresses == null
            )
            {
                throw new InvalidOperationException("Required database sets cannot be null.");
            }
            // Base query with soft delete filter
            var baseQuery = _context.Trips.Where(t => !t.IsDeleted);
            // Apply date filters
            if (startDate.HasValue)
                baseQuery = baseQuery.Where(t => t.CreatedAt >= startDate.Value);

            if (endDate.HasValue)
            {
                var end = endDate.Value.Date.AddDays(1).AddTicks(-1);
                baseQuery = baseQuery.Where(t => t.CreatedAt <= end);
            }
            // // Apply status filter
            if (status.HasValue)
                baseQuery = baseQuery.Where(t => t.Status == (TripStatus)status.Value);
            if (!string.IsNullOrEmpty(userId))
                baseQuery = baseQuery.Where(t => t.UserId == userId || t.DriverId == userId);

            // // Apply rating filter through UserReview
            if (rate.HasValue)
                baseQuery = baseQuery.Where(t =>
                    t.UserReview != null && t.UserReview.Score == rate.Value
                );

            // Apply trip type filter through Car
            if (tripType.HasValue)
                baseQuery = baseQuery.Where(t =>
                    t.Car != null && t.Car.CarType == (CarType)tripType.Value
                );
            Console.WriteLine($"After Filter Trips: {baseQuery}");

            // Get total count before pagination
            var totalCount = await baseQuery.CountAsync();

            // Get paged trip IDs
            var pagedTripIds = await baseQuery
                .OrderByDescending(t => t.CreatedAt)
                .Select(t => t.Id)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            if (!pagedTripIds.Any())
                return (new List<TripResponse>(), totalCount);

            // Detailed query with joins including addresses
            var tripsWithDetails = await (
                from trip in _context.Trips.Include(t => t.Car).Include(t => t.UserReview)
                where pagedTripIds.Contains(trip.Id)
                join pickupAddress in _context.Addresses
                    on trip.PickupId equals pickupAddress.Id
                    into paGroup
                from pickupAddress in paGroup.DefaultIfEmpty()
                join dropoffAddress in _context.Addresses
                    on trip.DropOffId equals dropoffAddress.Id
                    into daGroup
                from dropoffAddress in daGroup.DefaultIfEmpty()
                join tripPromo in _context.TripPromos
                    on trip.Id equals tripPromo.TripId
                    into tpGroup
                from tripPromo in tpGroup.DefaultIfEmpty()
                join promo in _context.Promos on tripPromo.PromoId equals promo.Id into pGroup
                from promo in pGroup.DefaultIfEmpty()
                join driverProfile in _context.DriverProfiles
                    on trip.DriverId equals driverProfile.UserId
                    into dpGroup
                from driverProfile in dpGroup.DefaultIfEmpty()
                join vehicle in _context.Vehicles
                    on driverProfile.Id equals vehicle.DriverId
                    into vGroup
                from vehicle in vGroup.DefaultIfEmpty()
                join user in _context.Users on trip.UserId equals user.Id into uGroup
                from user in uGroup.DefaultIfEmpty()
                join driverUser in _context.Users on trip.DriverId equals driverUser.Id into duGroup
                from driverUser in duGroup.DefaultIfEmpty()
                select new
                {
                    trip,
                    PromoCode = promo != null ? promo.Code : null,
                    Vehicle = vehicle,
                    UserProfileImgUrl = user != null ? user.ProfileImageUrl : null,
                    UserFirstName = user != null ? user.FirstName : null,
                    UserLastName = user != null ? user.LastName : null,
                    DriverImgProfile = driverUser != null ? driverUser.ProfileImageUrl : null,
                    DriverFirstName = driverProfile != null ? driverProfile.User.FirstName : null,
                    DriverLastName = driverProfile != null ? driverProfile.User.LastName : null,
                    PickupAddress = pickupAddress,
                    DropoffAddress = dropoffAddress,
                    UserReviewScore = trip.UserReview != null ? trip.UserReview.Score : (int?)null,
                    CarType = trip.Car != null ? trip.Car.CarType : (CarType?)null,
                }
            ).ToListAsync();

            // Group and map results
            var tripResponses = tripsWithDetails
                .GroupBy(x => x.trip.Id)
                .Select(group =>
                {
                    var firstRecord = group.First();
                    var trip = firstRecord.trip;

                    return new TripResponse
                    {
                        Id = trip.Id,
                        UserId = trip.UserId,
                        DriverId = trip.DriverId ?? string.Empty,
                        PickupId = trip.PickupId,
                        DropOffId = trip.DropOffId,
                        Distance = trip.Distance,
                        PickupLocation =
                            firstRecord.PickupAddress != null
                                ? $"{firstRecord.PickupAddress.AddressName}, {firstRecord.PickupAddress.AddressDetail}"
                                : null,
                        DropoffLocation =
                            firstRecord.DropoffAddress != null
                                ? $"{firstRecord.DropoffAddress.AddressName}, {firstRecord.DropoffAddress.AddressDetail}"
                                : null,
                        CreatedAt = trip.CreatedAt,
                        Status = trip.Status,
                        Promos = group
                            .Where(x => x.PromoCode != null)
                            .Select(x => x.PromoCode)
                            .Distinct()
                            .ToList(),
                        UserName = $"{firstRecord.UserFirstName} {firstRecord.UserLastName}",
                        UserProfileImgUrl = firstRecord.UserProfileImgUrl,
                        DriverName = $"{firstRecord.DriverFirstName} {firstRecord.DriverLastName}",
                        DriverProfileImgUrl = firstRecord.DriverImgProfile,
                        CarModel = firstRecord.Vehicle?.Model,
                        PlateNumber = firstRecord.Vehicle?.PlateNum,
                        Rating = firstRecord.UserReviewScore,
                        CarType = firstRecord.CarType.HasValue ? firstRecord.CarType.Value : null,
                    };
                })
                .OrderByDescending(x => x.CreatedAt)
                .ToList();

            return (tripResponses, totalCount);
        }

        public async Task<TripResponse?> GetTripDetailsByIdAsync(string tripId)
        {
            if (string.IsNullOrWhiteSpace(tripId))
                return null;

            if (
                _context.Trips == null
                || _context.TripPromos == null
                || _context.Promos == null
                || _context.DriverProfiles == null
                || _context.Vehicles == null
                || _context.Users == null
                || _context.Addresses == null
            )
            {
                throw new InvalidOperationException("Required database sets cannot be null.");
            }

            var tripDetail = await (
                from trip in _context.Trips.Include(t => t.Car).Include(t => t.UserReview)
                where trip.Id == tripId && !trip.IsDeleted
                join pickupAddress in _context.Addresses
                    on trip.PickupId equals pickupAddress.Id
                    into paGroup
                from pickupAddress in paGroup.DefaultIfEmpty()
                join dropoffAddress in _context.Addresses
                    on trip.DropOffId equals dropoffAddress.Id
                    into daGroup
                from dropoffAddress in daGroup.DefaultIfEmpty()
                join tripPromo in _context.TripPromos
                    on trip.Id equals tripPromo.TripId
                    into tpGroup
                from tripPromo in tpGroup.DefaultIfEmpty()
                join promo in _context.Promos on tripPromo.PromoId equals promo.Id into pGroup
                from promo in pGroup.DefaultIfEmpty()
                join driverProfile in _context.DriverProfiles
                    on trip.DriverId equals driverProfile.UserId
                    into dpGroup
                from driverProfile in dpGroup.DefaultIfEmpty()
                join vehicle in _context.Vehicles
                    on driverProfile.Id equals vehicle.DriverId
                    into vGroup
                from vehicle in vGroup.DefaultIfEmpty()
                join user in _context.Users on trip.UserId equals user.Id into uGroup
                from user in uGroup.DefaultIfEmpty()
                join driverUser in _context.Users on trip.DriverId equals driverUser.Id into duGroup
                from driverUser in duGroup.DefaultIfEmpty()
                select new
                {
                    trip,
                    PromoCode = promo != null ? promo.Code : null,
                    Vehicle = vehicle,
                    UserProfileImgUrl = user != null ? user.ProfileImageUrl : null,
                    UserFirstName = user != null ? user.FirstName : null,
                    UserLastName = user != null ? user.LastName : null,
                    DriverImgProfile = driverUser != null ? driverUser.ProfileImageUrl : null,
                    DriverFirstName = driverProfile != null ? driverProfile.User.FirstName : null,
                    DriverLastName = driverProfile != null ? driverProfile.User.LastName : null,
                    PickupAddress = pickupAddress,
                    DropoffAddress = dropoffAddress,
                    UserReviewScore = trip.UserReview != null ? trip.UserReview.Score : (int?)null,
                    CarType = trip.Car != null ? trip.Car.CarType : (CarType?)null,
                }
            ).ToListAsync();

            if (!tripDetail.Any())
                return null;

            var grouped = tripDetail.First();
            var tripEntity = grouped.trip;

            return new TripResponse
            {
                Id = tripEntity.Id,
                UserId = tripEntity.UserId,
                DriverId = tripEntity.DriverId ?? string.Empty,
                PickupId = tripEntity.PickupId,
                DropOffId = tripEntity.DropOffId,
                Distance = tripEntity.Distance,
                PickupLocation =
                    grouped.PickupAddress != null
                        ? $"{grouped.PickupAddress.AddressName}, {grouped.PickupAddress.AddressDetail}"
                        : null,
                DropoffLocation =
                    grouped.DropoffAddress != null
                        ? $"{grouped.DropoffAddress.AddressName}, {grouped.DropoffAddress.AddressDetail}"
                        : null,
                CreatedAt = tripEntity.CreatedAt,
                Status = tripEntity.Status,
                Promos = tripDetail
                    .Where(x => x.PromoCode != null)
                    .Select(x => x.PromoCode)
                    .Distinct()
                    .ToList(),
                UserName = $"{grouped.UserFirstName} {grouped.UserLastName}",
                UserProfileImgUrl = grouped.UserProfileImgUrl,
                DriverName = $"{grouped.DriverFirstName} {grouped.DriverLastName}",
                DriverProfileImgUrl = grouped.DriverImgProfile,
                CarModel = grouped.Vehicle?.Model,
                PlateNumber = grouped.Vehicle?.PlateNum,
                Rating = grouped.UserReviewScore,
                CarType = grouped.CarType.HasValue ? grouped.CarType.Value : null,
            };
        }
    }
}
