using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using Hangfire;
using Hangfire.MemoryStorage;
using HitaxiApi.Data;
using HitaxiApi.Helper;
using HitaxiApi.Models;
using HitaxiApi.Repositories;
using HitaxiApi.Services;
using HitaxiApi.Utils;
using HitaxiApi.Validators;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileProviders;
using Microsoft.IdentityModel.Tokens;
using Stripe;

public class Program
{
    private static void RegisterApplicationServices(IServiceCollection services)
    {
        // Register JwtTokenService here
        services.AddScoped<JwtTokenService>();
        services.AddScoped<IUserService, UserService>(); // Register IUserService and its implementation UserService
        services.AddScoped<IUserRepository, UserRepository>(); // Register IUserService and its implementation UserService

        // Register AddressService and AddressRepository
        services.AddScoped<IAddressService, AddressService>();
        services.AddScoped<IAddressRepository, AddressRepository>();
        services.AddScoped<AddressValidator>();

        services.AddScoped<IChatService, ChatService>(); // Register IUserService and its implementation UserService
        services.AddScoped<IChatRepository, ChatRepository>(); // Register IUserService and its implementation UserService
        services.AddScoped<ChatValidator>();

        services.AddScoped<IFAQService, FAQService>(); // Register IUserService and its implementation UserService
        services.AddScoped<IFAQRepository, FAQRepository>(); // Register IUserService and its implementation UserService
        services.AddScoped<FAQValidator>();

        services.AddScoped<IPolicyService, PolicyService>(); // Register IUserService and its implementation UserService
        services.AddScoped<IPolicyRepository, PolicyRepository>(); // Register IUserService and its implementation UserService
        services.AddScoped<PolicyValidator>();

        services.AddScoped<INotificationService, NotificationService>(); // Register IUserService and its implementation UserService
        services.AddScoped<INotificationRepository, NotificationRepository>(); // Register IUserService and its implementation UserService
        services.AddScoped<NotificationValidator>();

        services.AddScoped<IInviteFriendService, InviteFriendService>(); // Register IUserService and its implementation UserService
        services.AddScoped<IInviteFriendRepository, InviteFriendRepository>(); // Register IUserService and its implementation UserService
        services.AddScoped<InviteFriendValidator>();

        services.AddScoped<IPromoService, PromoService>(); // Register IUserService and its implementation UserService
        services.AddScoped<IPromoRepository, PromoRepository>(); // Register IUserService and its implementation UserService
        services.AddScoped<PromoValidator>();

        services.AddScoped<ITripService, TripService>(); // Register IUserService and its implementation UserService
        services.AddScoped<ITripRepository, TripRepository>(); // Register IUserService and its implementation UserService

        services.AddScoped<ICarService, CarService>(); // Register IUserService and its implementation UserService
        services.AddScoped<ICarRepository, CarRepository>(); // Register IUserService and its implementation UserService
        services.AddScoped<CarValidator>();

        services.AddScoped<IVehicleService, VehicleService>(); // Register IUserService and its implementation UserService
        services.AddScoped<IVehicleRepository, VehicleRepository>(); // Register IUserService and its implementation UserService

        services.AddScoped<ILocationService, LocationService>(); // Register IUserService and its implementation UserService
        services.AddScoped<ILocationRepository, LocationRepository>(); // Register IUserService and its implementation UserService
        services.AddScoped<LocationValidator>();

        services.AddScoped<IReviewUserService, ReviewUserService>(); // Register IUserService and its implementation UserService
        services.AddScoped<IReviewRepository, ReviewRepository>(); // Register IUserService and its implementation UserService
        services.AddScoped<ReviewValidator>();
        services.AddScoped<WebPushService>();

        services.AddScoped<IStripeService, StripeService>();
        services.AddScoped<IStripeRepository, StripeRepository>();

        services.AddScoped<Stripe.CustomerService>(); // Register IUserService and its implementation UserService
        services.AddScoped<ChargeService>(); // Register IUserService and its implementation UserService
        services.AddScoped<ProductService>(); // Register IUserService and its implementation UserService

        services.AddScoped<ITelegramService, TelegramService>(); // Add TelegramService to DI container
        services.AddScoped<IDriverSearchService, DriverSearchService>(); // Add TelegramService to DI container

        services.AddScoped<IBirthdayPromoService, BirthdayPromoService>(); // Add TelegramService to DI container
        services.AddScoped<ITripCompletionService, TripCompletionService>(); // Add TelegramService to DI container

        // services.AddScoped<IRedisRepository, RedisRepository>();
        // services.AddScoped<IRedisCacheService, RedisCacheService>();
    }

    private static void ConfigureServices(IServiceCollection services, IConfiguration configuration)
    {
        // Load Settings
        services.Configure<AppSettings>(configuration.GetSection("AppSettings"));

        var connectionString = configuration.GetConnectionString("DefaultConnection");
        services.AddDbContext<ApplicationDbContext>(options =>
            options.UseMySql(connectionString, new MySqlServerVersion(new Version(8, 0, 40)))
        );

        // Configure Authentication
        ConfigureAuthentication(services, configuration);
        // Register Application Services

        RegisterApplicationServices(services);
        // Add CORS Service

        services.AddCors(options =>
        {
            options.AddPolicy(
                "AllowSpecificOrigins",
                builder =>
                {
                    var corsOrigins = configuration
                        .GetSection("CORS:AllowedOrigins")
                        .Get<string[]>();
                    if (corsOrigins is null || corsOrigins.Length == 0)
                    {
                        throw new InvalidOperationException(
                            "CORS:AllowedOrigins is not configured properly."
                        );
                    }
                    builder
                        .WithOrigins(corsOrigins)
                        .AllowAnyMethod()
                        .AllowAnyHeader()
                        .AllowCredentials();
                }
            );
        });

        // Add Singleton services, which are the same throughout the application
        services.AddSwaggerGen(options =>
        {
            options.AddSecurityDefinition(
                "Bearer",
                new Microsoft.OpenApi.Models.OpenApiSecurityScheme
                {
                    Name = "Authorization",
                    Type = Microsoft.OpenApi.Models.SecuritySchemeType.Http,
                    Scheme = "Bearer",
                    BearerFormat = "JWT",
                    In = Microsoft.OpenApi.Models.ParameterLocation.Header,
                    Description =
                        "Enter 'Bearer' [space] and then your valid token in the text input below. Example: 'Bearer abc123'",
                }
            );

            options.AddSecurityRequirement(
                new Microsoft.OpenApi.Models.OpenApiSecurityRequirement
                {
                    {
                        new Microsoft.OpenApi.Models.OpenApiSecurityScheme
                        {
                            Reference = new Microsoft.OpenApi.Models.OpenApiReference
                            {
                                Type = Microsoft.OpenApi.Models.ReferenceType.SecurityScheme,
                                Id = "Bearer",
                            },
                        },
                        new string[] { }
                    },
                }
            );
        });

        // Extra services
        // Configure JsonSerializer globally
        services
            .AddControllers()
            .AddJsonOptions(options =>
            {
                options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles; // Change here
                options.JsonSerializerOptions.MaxDepth = 64; // Adjust this as needed
            });

        services.AddEndpointsApiExplorer();
        services.AddSwaggerGen();
    }

    private static void ConfigureAuthentication(
        IServiceCollection services,
        IConfiguration configuration
    )
    {
        var jwtSettings = configuration.GetSection("JwtSettings");
        var secretKey = jwtSettings.GetValue<string>("SecretKey");
        var audience = jwtSettings.GetValue<string>("Audience");
        var issuer = jwtSettings.GetValue<string>("Issuer"); // Add this line to retrieve 'Issuer'

        if (string.IsNullOrEmpty(secretKey))
        {
            throw new InvalidOperationException("SecretKey is not defined in JwtSettings");
        }

        if (string.IsNullOrEmpty(issuer) || string.IsNullOrEmpty(audience))
        {
            throw new InvalidOperationException(
                "Issuer or Audience is not defined in JwtSettings."
            );
        }

        // Configure Identity
        services
            .AddIdentity<User, IdentityRole>(options =>
            {
                options.User.RequireUniqueEmail = true;
            })
            .AddEntityFrameworkStores<ApplicationDbContext>()
            .AddDefaultTokenProviders()
            .AddUserValidator<UserValiator>();

        // Configure JWT Authentication
        services
            .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            .AddJwtBearer(options =>
            {
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = issuer, // Use the defined 'issuer' variable
                    ValidAudience = audience, // Use the 'audience' variable if applicable
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secretKey)),
                    ClockSkew = TimeSpan.Zero,
                    NameClaimType = JwtRegisteredClaimNames.Sub, // Ensure NameIdentifier is mapped to sub
                };

                options.Events = new JwtBearerEvents
                {
                    OnAuthenticationFailed = context =>
                    {
                        Console.WriteLine(
                            "Token authentication failed: " + context.Exception.Message
                        );
                        context.Response.Headers.Append("Token-Invalid", "true");
                        return Task.CompletedTask;
                    },
                    OnChallenge = context =>
                    {
                        Console.WriteLine("Token validation failed - challenge.");
                        context.HandleResponse();
                        context.Response.StatusCode = StatusCodes.Status401Unauthorized;
                        context.Response.ContentType = "application/json";
                        var options = new JsonSerializerOptions
                        {
                            ReferenceHandler = ReferenceHandler.Preserve,
                        };
                        var result = JsonSerializer.Serialize(
                            new { message = "You are not authorized" },
                            options
                        );
                        return context.Response.WriteAsync(result);
                    },
                    OnTokenValidated = context =>
                    {
                        Console.WriteLine("Token successfully validated.");

                        // Check if context.Principal is not null before accessing Identity
                        if (context.Principal?.Identity is ClaimsIdentity claimsIdentity)
                        {
                            // Proceed with accessing claims
                            foreach (var claim in claimsIdentity.Claims)
                            {
                                Console.WriteLine(
                                    $"Claim Type: {claim.Type}, Claim Value: {claim.Value}"
                                );
                            }
                        }
                        else
                        {
                            // Handle the case where context.Principal or context.Principal.Identity is null
                            Console.WriteLine("Principal or Identity is null.");
                        }

                        return Task.CompletedTask;
                    },
                };
                options.RequireHttpsMetadata = true;
                options.SaveToken = true;
            });

        services.Configure<IdentityOptions>(options =>
        {
            options.Password.RequireDigit = true;
            options.Password.RequiredLength = 8;
            options.Password.RequireNonAlphanumeric = true;
            options.Password.RequireUppercase = true;
            options.Password.RequireLowercase = false;
            options.User.RequireUniqueEmail = true;
        });
    }

    private static void ConfigureMiddlewares(WebApplication app)
    {
        app.UseSwagger();
        app.UseSwagger();
        app.UseSwaggerUI(c =>
        {
            c.SwaggerEndpoint("/swagger/v1/swagger.json", "My API V1");
            c.RoutePrefix = "swagger"; // Allows access at "/swagger"
        });
        var staticFilesPath = Path.Combine(Directory.GetCurrentDirectory(), "Public");
        if (!Directory.Exists(staticFilesPath))
        {
            Directory.CreateDirectory(staticFilesPath);
        }

        app.UseFileServer(
            new FileServerOptions
            {
                FileProvider = new PhysicalFileProvider(staticFilesPath),
                RequestPath = "/public",
                EnableDefaultFiles = true,
            }
        );

        app.UseHttpsRedirection();
        app.UseStaticFiles();
        app.UseRouting();
        app.UseCors("AllowSpecificOrigins");

        app.UseAuthentication();
        app.UseAuthorization();
    }

    [Obsolete]
    private static async Task Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);
        builder
            .Configuration.AddJsonFile("appsettings.json", optional: false, reloadOnChange: true)
            .AddJsonFile(
                $"appsettings.{builder.Environment.EnvironmentName}.json",
                optional: true,
                reloadOnChange: true
            )
            .AddEnvironmentVariables();

        ConfigureServices(builder.Services, builder.Configuration);
        builder.Services.AddHostedService<HeartbeatMonitor>();
        builder.Services.AddTransient<IEmailService, EmailService>();
        builder.Services.AddScoped<IAzureStorageService, AzureStorageService>();
        // Add Hangfire services using in-memory storage
        // Add Hangfire services using memory storage
        builder.Services.AddHangfire(config => config.UseMemoryStorage()); // This will use in-memory storage
        // Schedule birthday check to run daily at midnight local time

        // Add Hangfire server to run background jobs
        builder.Services.AddHangfireServer();
        builder.Services.AddSignalR(options =>
        {
            options.KeepAliveInterval = TimeSpan.FromSeconds(15); // Send pings every 15 seconds
            options.ClientTimeoutInterval = TimeSpan.FromMinutes(2); // Disconnect if no response within 2 minutes
        });
        // builder.Services.AddSingleton<IConnectionMultiplexer>(x => ConnectionMultiplexer.Connect(builder.Configuration.GetSection("Redis:RedisUrl".Value!.ToString())));
        var app = builder.Build();

        if (app.Environment.IsDevelopment()) { }

        // Seed data
        using (var scope = app.Services.CreateScope())
        {
            var services = scope.ServiceProvider;
            var userManager = services.GetRequiredService<UserManager<User>>();
            var roleManager = services.GetRequiredService<RoleManager<IdentityRole>>();
            await SeedData.Initialize(
                services,
                userManager,
                app.Configuration["AppSettings:DefaultPassword"]
            );
        }
        ConfigureMiddlewares(app);
        app.UseHangfireDashboard();
        var kyivTimeZone = TimeZoneInfo.FindSystemTimeZoneById("GTB Standard Time");
        RecurringJob.AddOrUpdate<IBirthdayPromoService>(
            "birthday-promos",
            s => s.CheckAndGenerateBirthdayPromosAsync(),
            "0 0 * * *", // Midnight daily
            kyivTimeZone
        );

        app.MapControllers();
        app.MapHub<ChatHub>("api/chatHub"); // Map your SignalR Hub endpoint
        app.Run();
    }
}
