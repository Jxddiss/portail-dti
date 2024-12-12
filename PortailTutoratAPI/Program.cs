using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using OpenIddict.Validation.AspNetCore;
using PortailTutoratAPI;
using PortailTutoratAPI.Data;
using PortailTutoratAPI.Hubs;
using PortailTutoratAPI.Services;
using SharedClasses.SharedServices;


var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpContextAccessor();
builder.Services.AddScoped<ICurrentUserService, CurrentUserService>();

builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    var connectionString = Environment.GetEnvironmentVariable("DB_URI") ?? builder.Configuration.GetConnectionString("localSqlServerConnection");
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString));
});

builder.Services.AddSingleton(serviceProvider =>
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

builder.Services.AddSignalR(options =>
{
    options.MaximumReceiveMessageSize = 1024 * 1024 * 10; // 10 MB
});

builder.Services.AddSingleton<IUserIdProvider, CustomUserIdProvider>();


builder.Services.AddControllers();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowClient", policy =>
    {
        policy.WithOrigins("https://localhost:3000")
        .AllowCredentials()
        .AllowAnyHeader()
        .AllowAnyMethod();

        policy.WithOrigins("https://localhost:7000")
        .AllowCredentials()
        .AllowAnyHeader()
        .AllowAnyMethod();
    });
});

builder.Services.AddOpenIddict()
    .AddValidation(options =>
    {
        options.SetIssuer("https://localhost:7000/");
        options.AddAudiences("apitutorat");

        options.AddEncryptionKey(new SymmetricSecurityKey(
            Convert.FromBase64String("DRjd/GnduI3Efzen9V9BvbNUfc/VKgXltV7Kbk9sMkY=")));

        options.UseSystemNetHttp();

        options.UseAspNetCore();
    });

builder.Services.AddAuthentication(OpenIddictValidationAspNetCoreDefaults.AuthenticationScheme);
builder.Services.AddAuthorization();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.AddSecurityDefinition("oauth2", new OpenApiSecurityScheme
    {
        Type = SecuritySchemeType.OAuth2,
        Flows = new OpenApiOAuthFlows
        {
            AuthorizationCode = new OpenApiOAuthFlow
            {
                AuthorizationUrl = new Uri("https://localhost:7000/connect/authorize"),
                TokenUrl = new Uri("https://localhost:7000/connect/token"),
                Scopes = new Dictionary<string, string>
                {
                    { "apitutorat", "tutorat server scope" }
                }
            },
        }
    });

    c.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference { Type = ReferenceType.SecurityScheme, Id = "oauth2" }
            },
            Array.Empty<string>()
        }
    });
});

builder.Services.AddHostedService<Worker>();

builder.Services.AddScoped<UsersService>();
builder.Services.AddScoped<AppointmentsService>();
builder.Services.AddScoped<FilesService>();
builder.Services.AddScoped<CommentsService>();

builder.Services.AddHttpClient<UsersService>(client =>
{
    client.BaseAddress = new Uri("https://localhost:7000/");
});

builder.Services.AddMemoryCache();

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.OAuthClientId("apitutorat");
    c.OAuthClientSecret("901564A5-E7FE-42CB-B10D-61EF6A8F3654");
});


app.UseHttpsRedirection();
app.UseCors("AllowClient");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.MapHub<ChatHub>("/conversation").RequireAuthorization();

app.Run();