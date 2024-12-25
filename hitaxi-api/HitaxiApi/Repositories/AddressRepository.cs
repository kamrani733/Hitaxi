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

    public async Task<bool> IsDuplicateAddressName(string AddressName)
    {
        if (_context.Addresses == null)
            throw new InvalidOperationException("Addresses is not initialized.");

        return await _context.Addresses.AnyAsync(a => a.AddressName == AddressName);
    }

    public async Task<List<UserSavedAddress>> GetAllSavedAddresses(string userId)
    {
        return await _context
            .UserSavedAddresses!.Where(x => x.UserId == userId)
            .Include(x => x.Address)
            .ToListAsync();
    }

    public async Task<UserSavedAddress?> GetSavedAddressById(string savedAddressId)
    {
        if (_context.UserSavedAddresses == null)
            throw new InvalidOperationException("UserSavedAddresses is not initialized.");

        return await _context
            .UserSavedAddresses.Include(sa => sa.Address)
            .FirstOrDefaultAsync(sa => sa.Id == savedAddressId);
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

            _context.Add(address);
            await _context.SaveChangesAsync();

            // Fetch the user to set the navigation property correctly
            var user = await _context.Users.FindAsync(userId);
            if (user == null)
                throw new InvalidOperationException("User not found");

            // Create a new user saved address linking to the address
            var userSavedAddress = new UserSavedAddress
            {
                User = user, // Set the User navigation property
                UserId = user.Id, // Set the User navigation property
                Address = address, // Set the Address navigation property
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

    public async Task<UserSavedAddress?> EditSavedAddress(
        string savedaddressId,
        EditAddressRequest request
    )
    {
        if (request is null)
            throw new ArgumentNullException(nameof(request));

        using var transaction = await _context.Database.BeginTransactionAsync();

        try
        {
            // Ensure UserSavedAddresses is not null
            var userSavedAddresses = _context.UserSavedAddresses;
            if (userSavedAddresses == null)
                throw new InvalidOperationException("UserSavedAddresses is not initialized.");

            // Find the UserSavedAddress by its ID
            var userSavedAddress = await userSavedAddresses
                .Include(x => x.Address) // Include the associated Address
                .FirstOrDefaultAsync(x => x.Id == savedaddressId);

            if (userSavedAddress == null)
                return null; // Return null if the saved address is not found

            var address = userSavedAddress.Address; // Get the associated Address

            // Update the address fields with the new data
            address.AddressName = request.AddressName;
            address.AddressDetail = request.AddressDetail;
            address.Lat = request.Lat;
            address.Lng = request.Lng;
            address.UpdatedAt = DateTime.UtcNow;

            // Save the changes to the Address
            _context.Update(address);
            await _context.SaveChangesAsync();

            // Commit the transaction
            await transaction.CommitAsync();

            // Return the updated UserSavedAddress (including the updated Address)
            return userSavedAddress;
        }
        catch (Exception)
        {
            // Rollback transaction in case of error
            await transaction.RollbackAsync();
            throw; // Re-throw the exception to propagate it
        }
    }

    public async Task<bool> DeleteSavedAddress(string savedAddressId)
    {
        using var transaction = await _context.Database.BeginTransactionAsync();

        try
        {
            if (_context.UserSavedAddresses == null || _context.Addresses == null)
                throw new InvalidOperationException("UserSavedAddresses is not initialized.");

            // Ensure UserSavedAddresses is not null
            var userSavedAddresses = _context.UserSavedAddresses;

            // Find the address by ID
            var userSavedAddress = await _context
                .UserSavedAddresses.Include(usa => usa.Address) // Make sure the related Address is included
                .FirstOrDefaultAsync(x => x.Id == savedAddressId);

            if (userSavedAddress == null)
                return false; // Address not found

            // Remove the user saved address
            _context.UserSavedAddresses.Remove(userSavedAddress);
            _context.Addresses.Remove(userSavedAddress.Address);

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
