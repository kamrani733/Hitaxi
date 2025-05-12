using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Validators;

public class FAQService : IFAQService
{
    private readonly IFAQRepository _faqRepository;
    private readonly FAQValidator _faqValidator;

    public FAQService(IFAQRepository faqRepository, FAQValidator faqValidator)
    {
        _faqRepository = faqRepository;
        _faqValidator = faqValidator ?? throw new ArgumentNullException(nameof(faqValidator));
    }

    public async Task<List<FAQ>> GetAllFAQs(string? searchTerm)
    {
        return await _faqRepository.GetAllFAQs(searchTerm);
    }

    public async Task<FAQ?> EditFAQ(string faqId, EditFAQRequest request)
    {
        var validationResult = _faqValidator.ValidateEditFAQRequest(faqId, request);
        if (!validationResult.IsValid)
        {
            throw new ArgumentException("Invalid FAQ request.");
        }
        return await _faqRepository.EditFAQ(faqId, request);
    }

    public async Task<FAQ?> CreateFAQ(CreateFAQRequest request)
    {
        var validationResult = _faqValidator.ValidateCreateFAQRequest(request);
        if (!validationResult.IsValid)
        {
            throw new ArgumentException("Invalid FAQ request.");
        }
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
