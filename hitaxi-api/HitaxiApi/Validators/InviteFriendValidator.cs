using HitaxiApi.DTOs.Requests;
using System;

namespace HitaxiApi.Validators
{
    public class InviteFriendValidator
    {
        public ValidationResult ValidateCreateInvitationRequest(CreateInvitationRequest request)
        {
            var errors = new List<string>();

            if (string.IsNullOrEmpty(request.InviteMethod.ToString()))
                errors.Add("InviteMethod is required.");
            
            if (string.IsNullOrEmpty(request.InvitedFriend.ToString()))
                errors.Add("InvitedFriend is required.");

            return new ValidationResult(errors);
        }

        public ValidationResult ValidateUpdateInvitationRequest(UpdateInvitationRequest request)
        {
            var errors = new List<string>();

            if (string.IsNullOrEmpty(request.InvitedId))
                errors.Add("Invitation ID is required.");

            // Additional validation checks for UpdateInvitationRequest can go here

            return new ValidationResult(errors);
        }
    }
}
