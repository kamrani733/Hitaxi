// AddressRepository.cs
using HitaxiApi.Data;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

public class AddressRepository : IAddressRepository
{
    private readonly ApplicationDbContext _context;

    public AddressRepository(ApplicationDbContext context)
    {
        _context = context ?? throw new ArgumentNullException(nameof(context));
    }

    public async Task<Address?> GetAddressById(string addressId)
    {
        if (_context.Addresses == null)
            throw new InvalidOperationException("Addresses is not initialized.");

        return await _context.Addresses.FirstOrDefaultAsync(sa => sa.Id == addressId);
    }

    public async Task<bool> IsDuplicateAddressName(string AddressName)
    {
        if (_context.Addresses == null)
            throw new InvalidOperationException("Addresses is not initialized.");

        return await _context.Addresses.AnyAsync(a => a.AddressName == AddressName);
    }

    public async Task<List<UserSavedAddress>> GetUserAllSavedAddresses(string userId)
    {
        return await _context
            .UserSavedAddresses!.Where(x => x.UserId == userId && !x.Address.IsDeleted)
            .Include(x => x.Address)
            .ToListAsync();
    }


    public async Task<(List<UserSavedAddress> Addresses, int TotalCount)> GetAllSavedAddresses(
        string? userId,
        string? searchTerm,
        int pageNumber,
        int pageSize
    )
    {
        var query = _context
            .UserSavedAddresses!.Include(x => x.Address)
            .Where(x => !x.Address.IsDeleted)
            .AsQueryable();

        if (!string.IsNullOrEmpty(userId))
        {
            query = query.Where(x => x.UserId == userId);
        }

        if (!string.IsNullOrEmpty(searchTerm))
        {
            string lowerSearch = searchTerm.ToLower();
            query = query.Where(x =>
                x.Address.AddressName.ToLower().Contains(lowerSearch)
                || x.Address.AddressDetail.ToLower().Contains(lowerSearch)
            );
        }

        int totalCount = await query.CountAsync();

        var addresses = await query
            .OrderByDescending(x => x.Address.CreatedAt) // Optional sorting
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return (addresses, totalCount);
    }

    public async Task<Address?> CreateAddress(Address address)
    {
        using var transaction = await _context.Database.BeginTransactionAsync();
        try
        {
            if (_context.Addresses == null)
                throw new InvalidOperationException("Addresses is not initialized.");

            _context.Addresses.Add(address);
            await _context.SaveChangesAsync();
            await transaction.CommitAsync();
        }
        catch (Exception)
        {
            // Rollback transaction in case of error
            await transaction.RollbackAsync();
            throw new InvalidOperationException("Addresses is not initialized.");
        }
        return address;
    }

    public async Task<UserSavedAddress?> CreateSavedAddress(
        string userId,
        CreateAddressRequest request
    )
    {
        if (request is null)
            throw new ArgumentNullException(nameof(request));

        using var transaction = await _context.Database.BeginTransactionAsync();

        try
        {
            // Create a new address
            var address = new Address
            {
                AddressName = request.AddressName,
                PlaceId = request.PlaceId,
                AddressDetail = request.AddressDetail,
                Lat = request.Lat,
                Lng = request.Lng,
                UserId = userId,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
            };
            if (_context.Addresses == null)
                throw new InvalidOperationException("Addresses is not initialized.");

            _context.Addresses.Add(address);
            await _context.SaveChangesAsync();
            // Fetch the user to set the navigation property correctly
            var user = await _context.Users.FindAsync(userId);
            if (user == null)
                throw new InvalidOperationException("User not found");

            // Create a new user saved address linking to the address
            var userSavedAddress = new UserSavedAddress
            {
                UserId = user.Id, // Set the User navigation property
                AddressId = address.Id, // Set the User navigation property
            };

            _context.Add(userSavedAddress);
            await _context.SaveChangesAsync();

            // Commit the transaction
            await transaction.CommitAsync();
            return userSavedAddress;
        }
        catch (Exception)
        {
            // Rollback transaction in case of error
            await transaction.RollbackAsync();
            throw; // Re-throw the exception to propagate it
        }
    }

    public async Task<Address?> EditAddress(string addressId, EditAddressRequest request)
    {
        if (request is null)
            throw new ArgumentNullException(nameof(request));

        using var transaction = await _context.Database.BeginTransactionAsync();

        try
        {
            if (_context.Addresses == null)
                throw new InvalidOperationException("Addresses is not initialized.");

            // Ensure UserSavedAddresses is not null
            var userAddress = await _context.Addresses.FirstOrDefaultAsync(sa =>
                sa.Id == addressId
            );
            if (userAddress == null)
                throw new InvalidOperationException("UserSavedAddresses is not initialized.");
            // Update the address fields with the new data
            userAddress.AddressName = request.AddressName;
            userAddress.AddressDetail = request.AddressDetail;
            userAddress.Lat = request.Lat;
            userAddress.Lng = request.Lng;
            userAddress.UpdatedAt = DateTime.UtcNow;

            // Save the changes to the Address
            _context.Update(userAddress);
            await _context.SaveChangesAsync();

            // Commit the transaction
            await transaction.CommitAsync();

            // Return the updated UserSavedAddress (including the updated Address)
            return userAddress;
        }
        catch (Exception)
        {
            // Rollback transaction in case of error
            await transaction.RollbackAsync();
            throw; // Re-throw the exception to propagate it
        }
    }

    public async Task<bool> DeleteAddress(string addressId)
    {
        using var transaction = await _context.Database.BeginTransactionAsync();

        try
        {
            if (_context.Addresses == null)
                throw new InvalidOperationException("Address is not initialized.");

            // Ensure UserSavedAddresses is not null
            var address = _context.Addresses;

            // Find the address by ID
            var userAddress = await _context.Addresses.FirstOrDefaultAsync(sa =>
                sa.Id == addressId
            );

            if (userAddress == null)
                return false; // Address not found

            // Remove the user saved address
            _context.Addresses.Remove(userAddress);

            await _context.SaveChangesAsync();

            // Commit the transaction
            await transaction.CommitAsync();
            return true;
        }
        catch (Exception)
        {
            // Rollback transaction in case of error
            await transaction.RollbackAsync();
            throw; // Re-throw the exception
        }
    }

    public async Task<bool> SoftDeleteAddress(string addressId)
    {
        if (_context.Addresses == null)
            throw new InvalidOperationException("Address is not initialized.");

        // Ensure UserSavedAddresses is not null
        var address = _context.Addresses;

        // Find the address by ID
        var userAddress = await _context.Addresses.FirstOrDefaultAsync(sa => sa.Id == addressId);

        if (userAddress == null)
            return false; // Address not found
        userAddress.IsDeleted = true;
        userAddress.DeletedAt = DateTime.UtcNow;
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<City> AddCityAsync(City city)
    {
        if (_context.Cities == null)
            throw new InvalidOperationException("Cities is not initialized.");
        if (city == null)
            throw new ArgumentNullException(nameof(city));
        _context.Cities.Add(city);
        await _context.SaveChangesAsync();
        return city;
    }

    public async Task<List<City>> GetAllCity()
    {
        if (_context.Cities == null)
            throw new InvalidOperationException("Cities is not initialized.");
        return await _context.Cities.ToListAsync();
    }

    public async Task<bool> DeleteCity(string cityId)
    {
        using var transaction = await _context.Database.BeginTransactionAsync();

        try
        {
            if (_context.Cities == null)
                throw new InvalidOperationException("Cities is not initialized.");

            // Find the address by ID
            var city = await _context.Cities.FirstOrDefaultAsync(sa => sa.Id == cityId);

            if (city == null)
                return false; // Address not found

            // Remove the user saved address
            _context.Cities.Remove(city);

            await _context.SaveChangesAsync();

            // Commit the transaction
            await transaction.CommitAsync();
            return true;
        }
        catch (Exception)
        {
            // Rollback transaction in case of error
            await transaction.RollbackAsync();
            throw; // Re-throw the exception
        }
    }
}
