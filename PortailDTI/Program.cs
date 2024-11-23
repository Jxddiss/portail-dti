using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using OpenIddict.Client.AspNetCore;
using OpenIddict.Client;
using static OpenIddict.Client.OpenIddictClientEvents;
using PortailDTI.Data;
using PortailDTI.Handlers;
using static OpenIddict.Abstractions.OpenIddictConstants;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpContextAccessor();


// Add services to the container.
builder.Services.AddControllersWithViews();

builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
    options.UseSqlServer(builder.Configuration.GetConnectionString("LocalSqlServerConnection"));
    options.UseOpenIddict();
});

builder.Services.AddOpenIddict()
    .AddCore(options =>
    {
        // Configure OpenIddict to use the Entity Framework 6.x stores and models.
        // Note: call ReplaceDefaultEntities() to replace the default OpenIddict entities.
        options.UseEntityFrameworkCore()
                .UseDbContext<ApplicationDbContext>();
    })
     .AddClient(options =>
     {
         // Note: this sample uses the code flow, but you can enable the other flows if necessary.
         options.AllowAuthorizationCodeFlow()
                .AllowRefreshTokenFlow();

         // Register the signing and encryption credentials used to protect
         // sensitive data like the state tokens produced by OpenIddict.
         options.AddDevelopmentEncryptionCertificate()
                .AddDevelopmentSigningCertificate();

         options.AddEncryptionKey(new SymmetricSecurityKey(
                 Convert.FromBase64String("DRjd/GnduI3Efzen9V9BvbNUfc/VKgXltV7Kbk9sMkY=")));

         options.UseAspNetCore()
               .EnableRedirectionEndpointPassthrough();

         options.UseWebProviders();

         // Register the System.Net.Http integration and use the identity of the current
         // assembly as a more specific user agent, which can be useful when dealing with
         // providers that use the user agent as a way to throttle requests (e.g Reddit).
         options.UseSystemNetHttp();


         // Add a client registration matching the client application definition in the server project.
         options.AddRegistration(new OpenIddictClientRegistration
         {
             Issuer = new Uri("https://localhost:7000/", UriKind.Absolute),
             ProviderName = "Local",
             ProviderDisplayName = "Local OIDC server",

             ClientId = "client-mvc",
             Scopes = { Scopes.Email, Scopes.Profile, Scopes.OfflineAccess },

             RedirectUri = new Uri("callback/login/local", UriKind.Relative),
             PostLogoutRedirectUri = new Uri("callback/logout/local", UriKind.Relative)
         });

         options.AddEventHandler<ApplyPostLogoutRedirectionResponseContext>(builder =>
         {
             builder.UseSingletonHandler<CustomPostLogoutRedirectionHandler>();
         });
     })
     .AddValidation(options =>
     {
         options.SetIssuer("https://localhost:7000/");
         options.AddAudiences("client-mvc");
         options.UseAspNetCore();
         options.AddEncryptionKey(new SymmetricSecurityKey(
            Convert.FromBase64String("DRjd/GnduI3Efzen9V9BvbNUfc/VKgXltV7Kbk9sMkY=")));

         options.UseSystemNetHttp();

         options.UseAspNetCore();
     });

builder.Services.AddAuthentication(options =>
{
    options.DefaultScheme = CookieAuthenticationDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = OpenIddictClientAspNetCoreDefaults.AuthenticationScheme;
})
.AddCookie(CookieAuthenticationDefaults.AuthenticationScheme, options =>
{
    options.LoginPath = "/login";
    options.LogoutPath = "/logout";
});


builder.Services.AddAuthorization();

var app = builder.Build();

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
    app.UseExceptionHandler("/Home/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

app.UseAuthentication();
app.UseAuthorization();

app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Home}/{action=Index}/{id?}");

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


app.Run();