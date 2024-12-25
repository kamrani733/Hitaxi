using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public class PolicyService : IPolicyService
{
    private readonly IPolicyRepository _policyRepository;

    public PolicyService(IPolicyRepository policyRepository)
    {
        _policyRepository = policyRepository;
    }

    public async Task<List<PrivacyPolicy>> GetAllPolicies()
    {
        return await _policyRepository.GetAllPolicies();
    }

    public async Task<PrivacyPolicy?> EditPolicy(string policyId, EditPolicyRequest request)
    {
        return await _policyRepository.EditPolicy(policyId, request);
    }

    public async Task<PrivacyPolicy?> CreatePolicy(CreatePolicyRequest request)
    {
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
