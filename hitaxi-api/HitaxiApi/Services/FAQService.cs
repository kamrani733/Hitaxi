using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public class FAQService : IFAQService
{
    private readonly IFAQRepository _faqRepository;

    public FAQService(IFAQRepository faqRepository)
    {
        _faqRepository = faqRepository;
    }

    public async Task<List<FAQ>> GetAllFAQs()
    {
        return await _faqRepository.GetAllFAQs();
    }

    public async Task<FAQ?> EditFAQ(string faqId, EditFAQRequest request)
    {
        return await _faqRepository.EditFAQ(faqId, request);
    }

    public async Task<FAQ?> CreateFAQ(CreateFAQRequest request)
    {
        return await _faqRepository.CreateFAQ(request);
    }

    public async Task<bool> DeleteFAQ(string faqId)
    {
        return await _faqRepository.DeleteFAQ(faqId);
    }

    public async Task<FAQ?> GetFAQById(string faqId)
    {
        return await _faqRepository.GetFAQById(faqId);
    }
}
