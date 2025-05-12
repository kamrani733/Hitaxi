// IAddressService.cs

using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IFAQService
{
    Task<List<FAQ>> GetAllFAQs(string? searchTerm);
    Task<FAQ?> CreateFAQ(CreateFAQRequest request);
    Task<FAQ?> EditFAQ(string faqId, EditFAQRequest request);
    Task<FAQ?> GetFAQById(string faqId);
    Task<bool> DeleteFAQ(string faqId);
}
