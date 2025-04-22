// Services/ITripCompletionService.cs

public interface ITripCompletionService
{
    Task FinalizeTripCompletion(string tripId);
}
