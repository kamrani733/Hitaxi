using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;
using HitaxiApi.Validators;

public class PolicyService : IPolicyService
{
    private readonly IPolicyRepository _policyRepository;
    private readonly PolicyValidator _policyValidator;

    public PolicyService(IPolicyRepository policyRepository, PolicyValidator policyValidator)
    {
        _policyRepository = policyRepository;
        _policyValidator =
            policyValidator ?? throw new ArgumentNullException(nameof(policyValidator));
    }

    public async Task<List<PrivacyPolicy>> GetAllPolicies(string? searchTerm)
    {
        return await _policyRepository.GetAllPolicies(searchTerm);
    }

    public async Task<PrivacyPolicy?> EditPolicy(string policyId, EditPolicyRequest request)
    {
        var validationResult = _policyValidator.ValidateEditPolicyRequest(policyId, request);
        if (!validationResult.IsValid)
        {
            throw new ArgumentException("Invalid Policy request.");
        }
        return await _policyRepository.EditPolicy(policyId, request);
    }

    public async Task<PrivacyPolicy?> CreatePolicy(CreatePolicyRequest request)
    {
        var validationResult = _policyValidator.ValidateCreatePolicyRequest(request);
        if (!validationResult.IsValid)
        {
            throw new ArgumentException("Invalid Policy request.");
        }
        return await _policyRepository.CreatePolicy(request);
    }

    public async Task<bool> DeletePolicy(string policyId)
    {
        return await _policyRepository.DeletePolicy(policyId);
    }

    public async Task<PrivacyPolicy?> GetPolicyById(string policyId)
    {
        return await _policyRepository.GetPolicyById(policyId);
    }
}
