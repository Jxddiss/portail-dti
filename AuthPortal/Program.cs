using Microsoft.EntityFrameworkCore;
using AuthPortal.Data;
using Microsoft.AspNetCore.Identity;
using Quartz;
using static OpenIddict.Abstractions.OpenIddictConstants;
using AuthPortal;
using Microsoft.IdentityModel.Tokens;
using SharedClasses.SharedServices;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllersWithViews();
builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    var connectionString = Environment.GetEnvironmentVariable("DB_URI") ?? builder.Configuration.GetConnectionString("localSqlServerConnection");
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString));
	options.UseOpenIddict();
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

builder.Services.AddIdentity<ApplicationUser, IdentityRole>()
	.AddEntityFrameworkStores<ApplicationDbContext>()
	.AddDefaultTokenProviders()
	.AddDefaultUI();

builder.Services.AddQuartz(options =>
{
	options.UseSimpleTypeLoader();
	options.UseInMemoryStore();
});

builder.Services.AddQuartzHostedService(options => options.WaitForJobsToComplete = true);
builder.Services.AddScoped<IUserClaimsPrincipalFactory<ApplicationUser>, ApplicationUserClaimsPrincipalFactory>();

builder.Services.AddOpenIddict()
	 .AddCore(options =>
	 {
		 options.UseEntityFrameworkCore()
				.UseDbContext<ApplicationDbContext>();

		 options.UseQuartz();
	 })
	.AddServer(options =>
	{
        options.SetAuthorizationEndpointUris("connect/authorize")
                .SetLogoutEndpointUris("connect/logout")
                .SetTokenEndpointUris("connect/token")
                .SetUserinfoEndpointUris("connect/userinfo")
                .AllowAuthorizationCodeFlow()
                .AddEphemeralSigningKey();

		options.RegisterScopes(Scopes.Email, Scopes.Profile, Scopes.Roles, "apitutorat");

		options.AllowAuthorizationCodeFlow()
				.AllowRefreshTokenFlow();

		options.AddDevelopmentEncryptionCertificate()
				.AddDevelopmentSigningCertificate();

		options.AddEncryptionKey(new SymmetricSecurityKey(
			Convert.FromBase64String("DRjd/GnduI3Efzen9V9BvbNUfc/VKgXltV7Kbk9sMkY=")));

		options.UseAspNetCore()
				.EnableAuthorizationEndpointPassthrough()
				.EnableLogoutEndpointPassthrough()
				.EnableTokenEndpointPassthrough()
				.EnableUserinfoEndpointPassthrough();
    })
	.AddValidation(options =>
    {
        // Import the configuration from the local OpenIddict server instance.
        options.UseLocalServer();

        // Register the ASP.NET Core host.
        options.UseAspNetCore();
    });

builder.Services.AddHostedService<Worker>();

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("https://localhost:7002")
            .AllowAnyHeader();

        policy.WithOrigins("https://localhost:3000")
            .AllowAnyHeader();

        policy.WithOrigins("https://localhost:7241")
            .AllowAnyHeader();
    });
});

builder.Services.AddSession(options =>
{
    options.IdleTimeout = TimeSpan.FromMinutes(30);
    options.Cookie.HttpOnly = true;
    options.Cookie.IsEssential = true;
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
	app.UseExceptionHandler("/Home/Error");
	// The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
	app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

app.UseCors();

app.UseAuthentication();
app.UseAuthorization();
app.UseSession();

app.Use(async (context, next) =>
{
    var logger = app.Services.GetRequiredService<ILogger<Program>>();
    logger.LogInformation("Request: {Method} {Path} {QueryString} {Cookies}",
        context.Request.Method,
        context.Request.Path,
        context.Request.QueryString,
        context.Request.Headers["Cookie"]);
    await next.Invoke();
});

app.UseEndpoints(endpoints =>
{
    endpoints.MapGet("/", context =>
    {
        context.Response.Redirect("/Identity/Account/Manage");
        return Task.CompletedTask;
    });

    endpoints.MapControllerRoute(
        name: "default",
        pattern: "{area=Identity}/{controller=Account}/{action=Manage}/{id?}"
	);

    endpoints.MapControllers();
    endpoints.MapDefaultControllerRoute();
    endpoints.MapRazorPages();
});

app.Run();
