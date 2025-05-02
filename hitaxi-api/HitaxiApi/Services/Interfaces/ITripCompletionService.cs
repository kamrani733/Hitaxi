// Services/ITripCompletionService.cs

public interface ITripCompletionService
{
    Task UpdatePromoUsageAsync(string tripId);
    Task FinalizeTripCompletion(string tripId);
}
