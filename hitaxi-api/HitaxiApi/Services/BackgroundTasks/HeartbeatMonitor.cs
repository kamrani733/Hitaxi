public class HeartbeatMonitor : BackgroundService
{
    private readonly IServiceProvider _serviceProvider;

    public HeartbeatMonitor(IServiceProvider serviceProvider)
    {
        _serviceProvider = serviceProvider;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            // Create a scope to resolve scoped services like IUserRepository
            using (var scope = _serviceProvider.CreateScope())
            {
                var userRepository = scope.ServiceProvider.GetRequiredService<IUserRepository>();
                
                // Now you can use userRepository inside this method
                await userRepository.MarkInactiveUsersAsync(TimeSpan.FromMinutes(1));
            }

            await Task.Delay(TimeSpan.FromSeconds(30), stoppingToken); // Run every minute
        }
    }
}
