// IDriverSearchService.cs


public interface IDriverSearchService
{
    Task StartDriverSearch(string tripId, DateTime searchStartTime);
    Task ProcessDriverSearch(string tripId, DateTime searchStartTime);
}
