using MudBlazorPortailDTI.Components;
using MudBlazor.Services;
using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication.OpenIdConnect;
using Microsoft.IdentityModel.Protocols.OpenIdConnect;
using Microsoft.AspNetCore.Authentication;
using MudBlazorPortailDTI.Services;
using System.Security.Claims;
using Microsoft.AspNetCore.Http.Features;
using MudBlazorPortailDTI.Hubs;
using MudBlazorPortailDTI;
using SharedClasses.SharedServices;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddMudServices();

builder.Services.AddLocalization();
builder.Services.AddControllers();
builder.Services.AddHttpContextAccessor();

//Pour tout ce qui est bug
builder.Logging.ClearProviders();
builder.Logging.AddConsole();
builder.Logging.SetMinimumLevel(LogLevel.Debug);

builder.Services.AddRazorPages();

// Add services to the container.
builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents();
    
builder.Services.AddSignalR(options =>
{
    options.MaximumReceiveMessageSize = 32 * 1024;
    options.EnableDetailedErrors = true;
});

builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    var connectionString = Environment.GetEnvironmentVariable("DB_URI") ?? builder.Configuration.GetConnectionString("localSqlServerConnection");
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString));
});

builder.Services.AddSingleton<MinioService>(serviceProvider =>
{
    var serviceUrl = Environment.GetEnvironmentVariable("MINIO_URL");
    var accessKey = Environment.GetEnvironmentVariable("MINIO_ACCESS_KEY");
    var secretKey = Environment.GetEnvironmentVariable("MINIO_SECRET_KEY");

    var config = new Amazon.S3.AmazonS3Config
    {
        ServiceURL = serviceUrl,
        ForcePathStyle = true
    };

    var credentials = new Amazon.Runtime.BasicAWSCredentials(accessKey, secretKey);

    return new MinioService(new Amazon.S3.AmazonS3Client(credentials, config));
});

builder.Services.AddScoped<DTIUserService>();
builder.Services.AddScoped<EvenementService>();
builder.Services.AddScoped<ProjetService>();
builder.Services.AddScoped<TacheService>();
builder.Services.AddScoped<ConversationService>();
builder.Services.AddScoped<CoursService>();
builder.Services.AddScoped<ClasseService>();
builder.Services.AddScoped<FichierService>();
builder.Services.AddScoped<RemiseService>();
builder.Services.AddScoped<NoteService>();
builder.Services.AddScoped<TutorielService>();
builder.Services.AddScoped<PublicationEtudiantService>();
builder.Services.AddScoped<CommentaireService>();

builder.Services.AddAuthentication(options =>
{
    options.DefaultScheme = CookieAuthenticationDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = OpenIdConnectDefaults.AuthenticationScheme;
})
.AddCookie()
.AddOpenIdConnect(options =>
{
    options.Authority = "https://localhost:7000";
    options.ClientId = "client-blazor";
    options.ResponseMode = "query";
    options.ResponseType = OpenIdConnectResponseType.Code;
    options.SaveTokens = true;
    options.Scope.Add("email");
    options.Scope.Add("openid");
    options.Scope.Add("profile");
    options.Scope.Add("roles");
    options.Scope.Add("offline_access");
    options.GetClaimsFromUserInfoEndpoint = true;
    options.ClaimActions.MapJsonKey("picture", "picture");
    options.Events = new OpenIdConnectEvents
    {
        OnTokenValidated = async context =>
        {
            var userService = context.HttpContext.RequestServices.GetRequiredService<DTIUserService>();
            var authServerId = context.Principal.FindFirst(ClaimTypes.NameIdentifier)?.Value;

            if (authServerId == null)
            {
                throw new Exception("Authentication failed: missing sub claim.");
            }

            // Get or create the user
            await userService.GetOrCreateUserAsync(authServerId);
        }
    };
});

builder.Services.AddScoped<UserService>();

builder.Services.AddHttpClient<UserService>(client =>
{
    client.BaseAddress = new Uri("https://localhost:7000/");
});
builder.Services.Configure<FormOptions>(options =>
{
    options.MultipartBodyLengthLimit = 50 * 1024 * 1024;
});

builder.Services.AddMemoryCache();

builder.Services.AddHostedService<Worker>();

var app = builder.Build();

string[] supportedCultures = { "en-US", "fr-CA" };
var localizationOptions = new RequestLocalizationOptions()
    .SetDefaultCulture(supportedCultures[1])
    .AddSupportedCultures(supportedCultures)
    .AddSupportedUICultures(supportedCultures);

app.UseRequestLocalization(localizationOptions);

// Ensure the database is created at startup
using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

    // If you're using migrations, you might want to use dbContext.Database.Migrate();
    // Use EnsureCreated() if you don't plan to use migrations
    dbContext.Database.EnsureCreated();  // For initial database creation
    // dbContext.Database.Migrate();  // Uncomment this if you're using migrations
}

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error", createScopeForErrors: true);
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();

app.UseStaticFiles();

app.UseRouting();

app.UseAuthentication();
app.UseAuthorization();

app.UseAntiforgery();

app.MapControllers();
app.MapRazorComponents<App>()
    .AddInteractiveServerRenderMode();

app.MapHub<ChatHub>("/chatHub");
app.MapFallbackToPage("/_Host");

app.Run();