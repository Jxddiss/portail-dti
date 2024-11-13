using Microsoft.EntityFrameworkCore;
using AuthPortal.Data;
using Microsoft.AspNetCore.Identity;
using Quartz;
using static OpenIddict.Abstractions.OpenIddictConstants;
using AuthPortal;
using Microsoft.IdentityModel.Tokens;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.Build.Construction;
using OpenIddict.Abstractions;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddControllersWithViews();
builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
	options.UseSqlServer(builder.Configuration.GetConnectionString("LocalSqlServerConnection"));
	options.UseOpenIddict();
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

builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.Cookie.HttpOnly = true;
        options.Cookie.SameSite = SameSiteMode.None; // Allows cross-origin
        options.Cookie.SecurePolicy = CookieSecurePolicy.Always; // Use `Always` for HTTPS
    });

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

        options.AddAudiences("apitutorat");

        // Register the ASP.NET Core host.
        options.UseAspNetCore();
    });

builder.Services.ConfigureApplicationCookie(options =>
{
    options.Cookie.Name = "MyAuthCookie";
    options.Cookie.SameSite = SameSiteMode.None;
    options.Cookie.SecurePolicy = CookieSecurePolicy.Always; // Enforce HTTPS
});

builder.Services.AddHostedService<Worker>();

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins("https://localhost:7002")
            .AllowAnyHeader();

        policy.WithOrigins("http://localhost:3000")
            .AllowAnyHeader();
    });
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
