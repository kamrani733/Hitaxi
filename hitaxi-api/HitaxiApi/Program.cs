using HitaxiApi.Data;
using HitaxiApi.Models;
using HitaxiApi.Services;
using Microsoft.AspNetCore.Authentication.Google;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.FileProviders;
using HitaxiApi.Utils;

internal class Program
{
    private static void ConfigureAuthentication(IServiceCollection services, IConfiguration configuration)
    {

        /**
         * Configure Identity with Role
         */
        services.AddIdentity<User, IdentityRole>(options =>
            {
                options.User.RequireUniqueEmail = false;
            })
            .AddEntityFrameworkStores<ApplicationDbContext>()
            .AddDefaultTokenProviders()
            .AddUserValidator<UserValiator>();

        /**
         * Add Google authentication
         */
        services.AddAuthentication(options =>
        {
            options.DefaultScheme = Microsoft.AspNetCore.Authentication.Cookies.CookieAuthenticationDefaults.AuthenticationScheme;
            options.DefaultChallengeScheme = GoogleDefaults.AuthenticationScheme;
        })
            .AddCookie()
            .AddGoogle(googleOptions =>
            {
                googleOptions.ClientId = configuration["Authentication:Google:ClientId"] ?? "";
                googleOptions.ClientSecret = configuration["Authentication:Google:ClientSecret"] ?? "";

            });

        /**
         * Configure cookie settings
         */
        services.Configure<IdentityOptions>(options =>
        {
            options.Password.RequireDigit = true;
            options.Password.RequiredLength = 8;
            options.Password.RequireNonAlphanumeric = true;
            options.Password.RequireUppercase = true;
            options.Password.RequireLowercase = false;

            options.User.RequireUniqueEmail = true;
        });

        services.ConfigureApplicationCookie(options =>
        {
            options.Events.OnRedirectToLogin = context =>
                {
                    if (context.Request.Path.StartsWithSegments("/api"))
                    {
                        context.Response.StatusCode = StatusCodes.Status401Unauthorized;
                    }
                    else
                    {
                        context.Response.Redirect(context.RedirectUri);
                    }
                    return Task.CompletedTask;
                };
            options.Events.OnRedirectToAccessDenied = context =>
            {
                context.Response.StatusCode = StatusCodes.Status403Forbidden;
                return Task.CompletedTask;
            };
            options.Cookie.HttpOnly = true;
            options.Cookie.SecurePolicy = CookieSecurePolicy.Always; // Use Always in production
            options.Cookie.SameSite = SameSiteMode.None;
            options.ExpireTimeSpan = TimeSpan.FromHours(1);
            options.LoginPath = "/login";
            options.SlidingExpiration = true;
        });
    }

    private static void ConfigureServices(IServiceCollection services, IConfiguration configuration)
    {
        /**
         * Load Settings
         */
        services.Configure<AppSettings>(configuration.GetSection("AppSettings"));

        /**
         * Add Database Context from SQL Server
         */
        var connectionString = configuration.GetConnectionString("DefaultConnection");
        services.AddDbContext<ApplicationDbContext>(options =>
            options.UseMySql(connectionString, new MySqlServerVersion("8.0.40")));

        /**
         * Configure Authentication
         */
        ConfigureAuthentication(services, configuration);

        /**
         * Add CORS Service
         */
        services.AddCors(options =>
        {
            options.AddPolicy("AllowSpecificOrigins", builder =>
            {
                var corsOrigins = configuration.GetSection("CORS:AllowedOrigins").Get<string[]>();
                builder.WithOrigins(corsOrigins)
                       .AllowAnyMethod()
                       .AllowAnyHeader()
                       .AllowCredentials();
            });
        });

        /**
         * Add Singletone services, which are the same through application
         */


        /**
         * Add Scoped services, which are unique to request
         */

        /**
         * Extra stuff
         */
        services.AddControllers();
        services.AddEndpointsApiExplorer();
        services.AddSwaggerGen();
    }

    private static void ConfigureMiddlewares(WebApplication app)
    {
        /**
         * Enable Swagger
         */
        app.UseSwagger();
        app.UseSwaggerUI();

        /**
         * Enable Static files middleware
         */
        var staticFilesPath = Path.Combine(Directory.GetCurrentDirectory(), "Public");
        if (!Directory.Exists(staticFilesPath))
        {
            Directory.CreateDirectory(staticFilesPath);
        }

        app.UseFileServer(new FileServerOptions
        {
            FileProvider = new PhysicalFileProvider(staticFilesPath),
            RequestPath = "/public",
            EnableDefaultFiles = true
        });

        /**
         * Add CORS Middleware
         */
        app.UseCors("AllowSpecificOrigins");
        
        app.UseHttpsRedirection();
        app.UseRouting();
        /**
         * Authentication and authorization
         */
        app.UseAuthentication();
        app.UseAuthorization();

    }

    private static async Task Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);
        builder.Configuration
            .AddJsonFile("appsettings.json", optional: false, reloadOnChange: true)
            .AddJsonFile($"appsettings.{builder.Environment.EnvironmentName}.json", optional: true, reloadOnChange: true)
            .AddEnvironmentVariables();

        /**
         * Configure Services
         */
        ConfigureServices(builder.Services, builder.Configuration);

        /**
         * Build application instance
         */
        var app = builder.Build();
        if (app.Environment.IsDevelopment())
        {

        }

        /**
         * Seed Initial Data
         */
        using (var scope = app.Services.CreateScope())
        {
            var services = scope.ServiceProvider;
            var userManager = services.GetRequiredService<UserManager<User>>();
            var roleManager = services.GetRequiredService<RoleManager<IdentityRole>>();
            await SeedData.Initialize(services, userManager, app.Configuration["AppSettings:DefaultPassword"]);
        }

        /**
         * Configure middlewares
         */
        ConfigureMiddlewares(app);
        app.MapControllers(); // This will map your controllers directly

        // app.MapControllers();
        app.Run();
    }
}
