// AddressRepository.cs
using HitaxiApi.Data;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

public class PolicyRepository : IPolicyRepository
{
    private readonly ApplicationDbContext _context;

    public PolicyRepository(ApplicationDbContext context)
    {
        _context = context ?? throw new ArgumentNullException(nameof(context));
    }

    public async Task<List<PrivacyPolicy>> GetAllPolicies(string? searchTerm)
    {
        if (_context.PrivacyPolicies == null)
            throw new InvalidOperationException("Users DbSet is not initialized.");

        var query = _context.PrivacyPolicies.AsQueryable();

        if (!string.IsNullOrWhiteSpace(searchTerm))
        {
            var term = searchTerm.ToLower().Trim();
            query = query.Where(u =>
                EF.Functions.Like((u.Title ?? "").ToLower(), $"%{term}%")
                || EF.Functions.Like((u.Text ?? "").ToLower(), $"%{term}%")
            );
        }
        // Materialize paged user list
        var privacies = await query.ToListAsync();
        return privacies;
    }

    public async Task<PrivacyPolicy?> GetPolicyById(string policyId)
    {
        if (_context.PrivacyPolicies == null)
            throw new InvalidOperationException("PrivacyPolicy is not initialized.");

        return await _context.PrivacyPolicies.FirstOrDefaultAsync(sa => sa.Id == policyId);
    }

    public async Task<PrivacyPolicy?> CreatePolicy(CreatePolicyRequest request)
    {
        if (request is null)
            throw new ArgumentNullException(nameof(request));

        using var transaction = await _context.Database.BeginTransactionAsync();

        try
        {
            // Create a new FAQ
            var policy = new PrivacyPolicy
            {
                Title = request.Title,
                Text = request.Text,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
            };

            _context.Add(policy);
            await _context.SaveChangesAsync();

            // Commit the transaction
            await transaction.CommitAsync();
            return policy;
        }
        catch (Exception)
        {
            // Rollback transaction in case of error
            await transaction.RollbackAsync();
            throw; // Re-throw the exception to propagate it
        }
    }

    public async Task<PrivacyPolicy?> EditPolicy(string policyId, EditPolicyRequest request)
    {
        if (request is null)
            throw new ArgumentNullException(nameof(request));

        using var transaction = await _context.Database.BeginTransactionAsync();

        try
        {
            // Ensure FAQs is not null
            var policies = _context.PrivacyPolicies;
            if (policies == null)
                throw new InvalidOperationException("Policy is not initialized.");

            // Find the FAQ by its ID
            var policy = await policies.FirstOrDefaultAsync(x => x.Id == policyId);

            if (policy == null)
                return null; // Return null if the FAQ is not found

            // Update the FAQ fields with the new data

            policy.Title = request.Title;
            policy.Text = request.Text;
            policy.CreatedAt = DateTime.UtcNow;
            policy.UpdatedAt = DateTime.UtcNow;
            // Save the changes to the FAQ
            _context.Update(policy);
            await _context.SaveChangesAsync();

            // Commit the transaction
            await transaction.CommitAsync();

            return policy;
        }
        catch (Exception)
        {
            // Rollback transaction in case of error
            await transaction.RollbackAsync();
            throw; // Re-throw the exception
        }
    }

    public async Task<bool> DeletePolicy(string policyId)
    {
        using var transaction = await _context.Database.BeginTransactionAsync();

        try
        {
            var policies = _context.PrivacyPolicies;
            if (policies == null)
                throw new InvalidOperationException("policies is not initialized.");

            // Find the FAQ by ID
            var policy = await policies.FirstOrDefaultAsync(x => x.Id == policyId);

            if (policy == null)
                return false; // FAQ not found

            // Remove the FAQ
            policies.Remove(policy);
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
