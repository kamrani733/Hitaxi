// IAddressService.cs

using HitaxiApi.DTOs.Requests;
using HitaxiApi.Models;

public interface IPolicyRepository
{
    Task<List<PrivacyPolicy>> GetAllPolicies(string? searchTerm);
    Task<PrivacyPolicy?> CreatePolicy(CreatePolicyRequest request);
    Task<PrivacyPolicy?> EditPolicy(string policyId, EditPolicyRequest request);
    Task<PrivacyPolicy?> GetPolicyById(string policyId);
    Task<bool> DeletePolicy(string policyId);
}
