// AddressRepository.cs
using HitaxiApi.Data;
using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using Microsoft.EntityFrameworkCore;

public class FAQRepository : IFAQRepository
{
    private readonly ApplicationDbContext _context;

    public FAQRepository(ApplicationDbContext context)
    {
        _context = context ?? throw new ArgumentNullException(nameof(context));
    }

    public async Task<List<FAQ>> GetAllFAQs(string? searchTerm)
    {
        if (_context.FAQs == null)
            throw new InvalidOperationException("Users DbSet is not initialized.");

        var query = _context.FAQs.AsQueryable();

        if (!string.IsNullOrWhiteSpace(searchTerm))
        {
            var term = searchTerm.ToLower().Trim();
            query = query.Where(u =>
                EF.Functions.Like((u.Answer ?? "").ToLower(), $"%{term}%")
                || EF.Functions.Like((u.Question ?? "").ToLower(), $"%{term}%")
                || EF.Functions.Like((u.Keyword ?? "").ToLower(), $"%{term}%")
            );
        }
        // Materialize paged user list
        var faqs = await query.ToListAsync();
        return faqs;
    }

    public async Task<FAQ?> GetFAQById(string faqId)
    {
        if (_context.FAQs == null)
            throw new InvalidOperationException("FAQs is not initialized.");

        return await _context.FAQs.FirstOrDefaultAsync(sa => sa.Id == faqId);
    }

    public async Task<FAQ?> CreateFAQ(CreateFAQRequest request)
    {
        if (request is null)
            throw new ArgumentNullException(nameof(request));

        using var transaction = await _context.Database.BeginTransactionAsync();

        try
        {
            // Create a new FAQ
            var faq = new FAQ
            {
                Question = request.Question,
                Keyword = request.Keyword,
                Answer = request.Answer,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow,
            };

            _context.Add(faq);
            await _context.SaveChangesAsync();

            // Commit the transaction
            await transaction.CommitAsync();
            return faq;
        }
        catch (Exception)
        {
            // Rollback transaction in case of error
            await transaction.RollbackAsync();
            throw; // Re-throw the exception to propagate it
        }
    }

    public async Task<FAQ?> EditFAQ(string faqId, EditFAQRequest request)
    {
        if (request is null)
            throw new ArgumentNullException(nameof(request));

        using var transaction = await _context.Database.BeginTransactionAsync();

        try
        {
            // Ensure FAQs is not null
            var faqs = _context.FAQs;
            if (faqs == null)
                throw new InvalidOperationException("FAQs is not initialized.");

            // Find the FAQ by its ID
            var faq = await faqs.FirstOrDefaultAsync(x => x.Id == faqId);

            if (faq == null)
                return null; // Return null if the FAQ is not found

            // Update the FAQ fields with the new data
            faq.Question = request.Question;
            faq.Keyword = request.Keyword;
            faq.Answer = request.Answer;
            faq.UpdatedAt = DateTime.UtcNow;

            // Save the changes to the FAQ
            _context.Update(faq);
            await _context.SaveChangesAsync();

            // Commit the transaction
            await transaction.CommitAsync();

            return faq;
        }
        catch (Exception)
        {
            // Rollback transaction in case of error
            await transaction.RollbackAsync();
            throw; // Re-throw the exception
        }
    }

    public async Task<bool> DeleteFAQ(string faqId)
    {
        using var transaction = await _context.Database.BeginTransactionAsync();

        try
        {
            var faqs = _context.FAQs;
            if (faqs == null)
                throw new InvalidOperationException("FAQs is not initialized.");

            // Find the FAQ by ID
            var faq = await faqs.FirstOrDefaultAsync(x => x.Id == faqId);

            if (faq == null)
                return false; // FAQ not found

            // Remove the FAQ
            faqs.Remove(faq);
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
