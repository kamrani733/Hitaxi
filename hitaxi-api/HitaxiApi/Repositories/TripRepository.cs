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
        private readonly IServiceProvider _serviceProvider;

        public TripRepository(
            ApplicationDbContext context,
            ILogger<TripRepository> logger,
            IServiceProvider serviceProvider
        )
        {
            _context = context;
            _logger = logger;
            _serviceProvider = serviceProvider;
        }

        public async Task<bool> SearchForDriverAsync(string tripId)
        {
            _logger.LogInformation("SearchForDriverAsync started for tripId: {TripId}", tripId);

            if (
                _context.Trips == null
                || _context.TripQuests == null
                || _context.Locations == null
                || _context.DriverProfiles == null
            )
                throw new InvalidOperationException("Required sets cannot be null.");

            // Fetch the trip and verify its status
            var trip = await _context
                .Trips.Include(t => t.PickupAddress)
                .FirstOrDefaultAsync(t => t.Id == tripId);

            if (trip == null || trip.Status != TripStatus.SearchingForDriver)
            {
                _logger.LogWarning(
                    "No trip found or status is not 'SearchingForDriver' for tripId: {TripId}",
                    tripId
                );
                return false;
            }

            // Delete any existing TripQuests for this tripId
            _logger.LogInformation("Deleting existing TripQuests for tripId: {TripId}", tripId);
            var existingQuests = await _context
                .TripQuests.Where(q => q.TripId == tripId)
                .ToListAsync();
            if (existingQuests.Any())
            {
                _context.TripQuests.RemoveRange(existingQuests);
                await _context.SaveChangesAsync();
            }

            var userLocation = trip.PickupAddress;
            _logger.LogInformation("User location: {Location}", userLocation);

            // Timer setup
            var sentRequests = new HashSet<string>();
            var endTime = DateTime.UtcNow.AddMinutes(2); // Search for 2 minutes
            var timer = new System.Timers.Timer(5000); // Check every 5 seconds

            timer.Elapsed += async (sender, e) =>
            {
                using var scope = _serviceProvider.CreateScope();
                var scopedContext =
                    scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
                if (scopedContext.Trips == null || scopedContext.TripQuests == null)
                    throw new InvalidOperationException("Trips set cannot be null.");

                var currentTrip = await scopedContext.Trips.FirstOrDefaultAsync(t =>
                    t.Id == tripId
                );
                if (currentTrip == null || currentTrip.Status != TripStatus.SearchingForDriver)
                {
                    // If the trip status has changed or is canceled
                    await InvalidateAcceptedQuestsAsync(tripId); // Invalidate quests if needed
                    timer.Stop();
                    _logger.LogInformation(
                        "Search canceled for tripId: {TripId} as the trip status changed.",
                        tripId
                    );
                    return;
                }

                if (DateTime.UtcNow > endTime)
                {
                    timer.Stop();
                    _logger.LogWarning(
                        "Time limit reached. No driver found for tripId: {TripId}",
                        tripId
                    );

                    var tripToUpdate = await scopedContext.Trips.FindAsync(tripId);
                    if (tripToUpdate != null)
                    {
                        tripToUpdate.Status = TripStatus.NotFoundDriver;
                        tripToUpdate.UpdatedAt = DateTime.UtcNow;
                        // Invalidate all TripQuests for this trip
                        var tripQuests = await scopedContext
                            .TripQuests.Where(q =>
                                q.TripId == tripId && q.QuestStatus == QuestStatus.Valid
                            )
                            .ToListAsync();
                        foreach (var quest in tripQuests)
                        {
                            quest.QuestStatus = QuestStatus.NotValid; // Update quest status to Invalid
                        }
                        await scopedContext.SaveChangesAsync();
                    }

                    return;
                }

                _logger.LogInformation(
                    "Timer tick: Checking online drivers for tripId: {TripId}",
                    tripId
                );

                var drivers = await scopedContext
                    .Users.Include(u => u.DriverProfile)
                    .Where(u => u.DriverProfile != null && u.IsOnline)
                    .ToListAsync();

                foreach (var driver in drivers)
                {
                    // Ensure no duplicate TripQuests for this tripId and driver
                    if (scopedContext.TripQuests == null)
                        throw new InvalidOperationException("TripQuests set cannot be null.");

                    var existingQuest = await scopedContext.TripQuests.FirstOrDefaultAsync(q =>
                        q.TripId == tripId && q.DriverId == driver.Id
                    );

                    if (existingQuest != null)
                    {
                        _logger.LogInformation(
                            "A quest already exists for tripId: {TripId} and driverId: {DriverId}, skipping.",
                            tripId,
                            driver.Id
                        );
                        continue; // Skip if a quest already exists
                    }
                    else if (!sentRequests.Contains(driver.Id))
                    {
                        await CheckDriverEligibility(driver, userLocation, tripId, sentRequests);
                    }
                }

                var acceptedTrip =
                    scopedContext.Trips != null
                        ? await scopedContext.Trips.FirstOrDefaultAsync(t =>
                            t.Id == tripId && t.Status == TripStatus.InProgress
                        )
                        : null;

                if (acceptedTrip != null)
                {
                    timer.Stop();
                    _logger.LogInformation("Driver accepted the tripId: {TripId}", tripId);
                }
            };

            timer.Start();

            // Wait for the timer to complete
            await Task.Delay(TimeSpan.FromMinutes(5));
            timer.Stop();

            // Final check for trip status
            var finalTripStatus = await _context.Trips.FirstOrDefaultAsync(t =>
                t.Id == tripId && t.Status == TripStatus.InProgress
            );

            if (finalTripStatus != null)
            {
                _logger.LogInformation("Trip is now in progress for tripId: {TripId}", tripId);
                return true;
            }

            _logger.LogWarning("TripId: {TripId} could not find a driver in time.", tripId);
            return false;
        }

        private async Task CheckDriverEligibility(
            User driver,
            Address userLocation,
            string tripId,
            HashSet<string> sentRequests
        )
        {
            if (
                _context.DriverProfiles == null
                || _context.Locations == null
                || _context.TripQuests == null
            )
                throw new InvalidOperationException("DriverProfiles set cannot be null.");
            _logger.LogInformation("******  Found a driver for tripId: {TripId}", driver.Id);

            var driverLocation = await _context
                .Locations.Where(l => l.UserId == driver.Id)
                .OrderByDescending(l => l.LastUpdatedAt)
                .FirstOrDefaultAsync();

            // Only get active vehicles
            var activeVehicles = await _context
                .DriverProfiles.Where(dp => dp.UserId == driver.Id)
                .Select(dp => dp.Vehicles.Where(v => v.Status == VehicleStatus.Active).ToList())
                .FirstOrDefaultAsync();

            if (activeVehicles == null || !activeVehicles.Any())
                return;

            if (driverLocation == null)
                return;

            var distance = CalculateDistance(
                double.Parse(userLocation.Lat),
                double.Parse(userLocation.Lng),
                double.Parse(driverLocation.Lat),
                double.Parse(driverLocation.Lng)
            );

            var driverProfile = await _context.DriverProfiles.FirstOrDefaultAsync(dp =>
                dp.UserId == driver.Id
            );
            if (
                driverProfile == null
                || driverProfile.DriverSubscription == DriverSubscription.NotSubscribed
            )
                return;
            var subscriptionRadius = 10;

            if (distance <= subscriptionRadius)
            {
                _logger.LogInformation(
                    "****** Found  Driver is in the distance {TripId}",
                    driver.Id
                );

                // Send trip request to this driver
                sentRequests.Add(driver.Id);
                var tripQuest = new TripQuest
                {
                    TripId = tripId,
                    DriverId = driver.Id,
                    QuestStatus = QuestStatus.Valid,
                };
                _logger.LogInformation("Found {tripQuest} subscriptionRadius.", tripQuest);

                _context.TripQuests.Add(tripQuest);
                await _context.SaveChangesAsync();
            }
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
            // First, delete the related TripPromos for this trip.
            if (_context.TripPromos == null)
                throw new InvalidOperationException("TripPromos set cannot be null.");

            var tripPromos = _context.TripPromos.Where(tp => tp.TripId == tripId).ToList();

            if (tripPromos.Any())
            {
                _context.TripPromos.RemoveRange(tripPromos); // Remove related TripPromos records
                await _context.SaveChangesAsync(); // Save the changes
            }

            // Now, delete the Trip itself.
            var trip = await _context.Trips.FindAsync(tripId);
            if (trip != null)
            {
                _context.Trips.Remove(trip);
                await _context.SaveChangesAsync(); // Save the changes to remove the trip
            }
        }

        private double DegreesToRadians(double degrees) => degrees * Math.PI / 180;

        private double CalculateDistance(double lat1, double lon1, double lat2, double lon2)
        {
            const double R = 6371; // Radius of Earth in kilometers
            var dLat = DegreesToRadians(lat2 - lat1);
            var dLon = DegreesToRadians(lon2 - lon1);
            var a =
                Math.Sin(dLat / 2) * Math.Sin(dLat / 2)
                + Math.Cos(DegreesToRadians(lat1))
                    * Math.Cos(DegreesToRadians(lat2))
                    * Math.Sin(dLon / 2)
                    * Math.Sin(dLon / 2);
            var c = 2 * Math.Atan2(Math.Sqrt(a), Math.Sqrt(1 - a));
            return R * c;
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
            if (_context.Trips == null || _context.TripPromos == null || _context.Promos == null)
                throw new InvalidOperationException("Trips set or Promos set cannot be null.");

            // Fetch the trip with its basic details
            var trip = await _context
                .Trips.Include(t => t.Car) // Include the related Car entity
                .FirstOrDefaultAsync(t => t.Id == tripId);

            if (trip == null)
                return null;

            // Fetch the promo ids associated with the trip
            var promoIds = await _context
                .TripPromos.Where(tp => tp.TripId == tripId)
                .Select(tp => tp.PromoId) // Get the PromoId from TripPromo
                .ToListAsync();

            // Fetch the promos corresponding to the promoIds
            var promos = await _context
                .Promos.Where(p => promoIds.Contains(p.Id)) // Fetch Promos based on PromoId
                .Select(p => p.Code) // Assuming PromoCode is a string field in Promo
                .ToListAsync();

            // Map the Trip to the TripResponse, including the Promos list
            var tripResponse = TripResponse.MapToDto(trip);
            tripResponse.Promos = promos; // Add the promo codes to the TripResponse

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

        public async Task<Trip?> UpdateAsync(Trip trip)
        {
            if (_context.Trips == null || _context.DriverProfiles == null)
                throw new InvalidOperationException("Trips set cannot be null.");

            // Retrieve the existing trip
            var existingTrip = await _context.Trips.FindAsync(trip.Id);
            if (existingTrip == null)
                return null; // Return null if the trip is not found

            // Check if the trip status is being updated to Completed
            if (existingTrip.Status != TripStatus.Completed && trip.Status == TripStatus.Completed)
            {
                await UpdatePromoUsageAsync(trip.Id);
                trip.FinshedAt = DateTime.UtcNow;

                // Retrieve the driver profile using the DriverId from the trip
                var driverProfile = await _context.DriverProfiles.FirstOrDefaultAsync(dp =>
                    dp.UserId == trip.DriverId
                );
                if (driverProfile == null)
                    throw new KeyNotFoundException("Driver profile not found.");

                // Count the number of completed trips for the driver
                var completedTripsCount = await _context.Trips.CountAsync(t =>
                    t.DriverId == trip.DriverId && t.Status == TripStatus.Completed
                );
                driverProfile.NumTrips += 1;
                _context.DriverProfiles.Update(driverProfile);
            }

            // Update the trip
            _context.Trips.Update(trip);
            await _context.SaveChangesAsync();
            if (trip.Status == TripStatus.SearchingForDriver)
            {
                await SearchForDriverAsync(trip.Id);
                await _context.SaveChangesAsync();
            }

            return trip; // Ensure a Trip object is returned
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

                if (_context.TripPromos == null)
                    throw new InvalidOperationException("TripPromos is not initialized.");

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

        public async Task UpdatePromoUsageAsync(string tripId)
        {
            if (_context.TripPromos == null || _context.Promos == null)
                throw new InvalidOperationException("Database sets cannot be null.");

            // Fetch related TripPromos and their associated Promos in one query.
            var tripPromosWithDetails = await _context
                .TripPromos.Where(tp => tp.TripId == tripId)
                .Join(
                    _context.Promos,
                    tp => tp.PromoId,
                    p => p.Id,
                    (tp, p) => new { TripPromo = tp, Promo = p }
                )
                .ToListAsync();

            if (tripPromosWithDetails.Count == 0)
                return; // No promos to update.

            foreach (var item in tripPromosWithDetails)
            {
                item.Promo.UsageCount += 1; // Increment usage count in-memory.
                // Deactivate promo if reached max usage
                if (item.Promo.UsageCount >= item.Promo.MaxUsage)
                {
                    item.Promo.Status = PromoStatus.Inactive;
                }
            }

            // Save changes in batch to reduce database hits.
            await _context.SaveChangesAsync();
        }

        public async Task InvalidateAcceptedQuestsAsync(string tripId)
        {
            // Fetch and invalidate quests for the given tripId
            if (_context.TripQuests == null)
                throw new InvalidOperationException("TripQuests set cannot be null.");

            var quests = await _context
                .TripQuests.Where(q => q.TripId == tripId && q.QuestStatus == QuestStatus.Valid)
                .ToListAsync();

            foreach (var quest in quests)
            {
                quest.QuestStatus = QuestStatus.NotValid;
            }

            await _context.SaveChangesAsync();
            _logger.LogInformation("Invalidated quests for tripId: {TripId}", tripId);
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
            int status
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
                    && (t.Status == (TripStatus)status)
                );
                // Get the total count of trips that match the criteria.
                var totalCount = await baseQuery.CountAsync();
                // Step 1: Retrieve only the paged Trip IDs.
                var pagedTripIds = await _context
                    .Trips.Where(t =>
                        (t.UserId == userId || t.DriverId == userId)
                        && !t.IsDeleted
                        && t.Status == (TripStatus)status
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
    }
}
