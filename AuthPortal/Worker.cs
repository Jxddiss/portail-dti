using OpenIddict.Abstractions;
using AuthPortal.Data;
using static OpenIddict.Abstractions.OpenIddictConstants;

namespace AuthPortal
{
	public class Worker : IHostedService
	{
		private readonly IServiceProvider _serviceProvider;

		public Worker(IServiceProvider serviceProvider)
			=> _serviceProvider = serviceProvider;

		public async Task StartAsync(CancellationToken cancellationToken)
		{
			await using var scope = _serviceProvider.CreateAsyncScope();

			var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
			await context.Database.EnsureCreatedAsync();

			var manager = scope.ServiceProvider.GetRequiredService<IOpenIddictApplicationManager>();

            if (await manager.FindByClientIdAsync("client-mvc") is null)
			{
				await manager.CreateAsync(new OpenIddictApplicationDescriptor
				{
					ClientId = "client-mvc",
					ConsentType = ConsentTypes.Implicit,
					DisplayName = "MVC client application",
					RedirectUris =
				{
					new Uri("https://localhost:7002/callback/login/local")
				},
					PostLogoutRedirectUris =
				{
					new Uri("https://localhost:7002/callback/logout/local")
				},
					Permissions =
				{
					Permissions.Endpoints.Authorization,
					Permissions.Endpoints.Logout,
					Permissions.Endpoints.Token,
					Permissions.GrantTypes.AuthorizationCode,
                    Permissions.GrantTypes.RefreshToken,
                    Permissions.ResponseTypes.Code,
					Permissions.Scopes.Email,
					Permissions.Scopes.Profile,
					Permissions.Scopes.Roles
				},
					Requirements =
				{
					Requirements.Features.ProofKeyForCodeExchange
				}
				});
			}

            if (await manager.FindByClientIdAsync("client-blazor") is null)
            {
                await manager.CreateAsync(new OpenIddictApplicationDescriptor
                {
                    ClientId = "client-blazor",
                    ConsentType = ConsentTypes.Implicit,
                    DisplayName = "Blazor client application",
                    RedirectUris =
                {
                    new Uri("https://localhost:7002/callback/login/local")
                },
                    PostLogoutRedirectUris =
                {
                    new Uri("https://localhost:7002/callback/logout/local")
                },
                    Permissions =
                {
                    Permissions.Endpoints.Authorization,
                    Permissions.Endpoints.Logout,
                    Permissions.Endpoints.Token,
                    Permissions.GrantTypes.AuthorizationCode,
                    Permissions.GrantTypes.RefreshToken,
                    Permissions.ResponseTypes.Code,
                    Permissions.Scopes.Email,
                    Permissions.Scopes.Profile,
                    Permissions.Scopes.Roles
                },
                    Requirements =
                {
                    Requirements.Features.ProofKeyForCodeExchange
                }
                });
            }

            if (await manager.FindByClientIdAsync("client-react") is null)
			{
                await manager.CreateAsync(new OpenIddictApplicationDescriptor
				{
					ClientId = "client-react",
					ConsentType = ConsentTypes.Implicit,
					DisplayName = "React client application",
					RedirectUris =
				{
					new Uri("http://localhost:3000/oauth/callback/")
				},
					PostLogoutRedirectUris =
				{
					new Uri("http://localhost:3000/")
				},
					Permissions =
				{
					Permissions.Endpoints.Authorization,
					Permissions.Endpoints.Logout,
					Permissions.Endpoints.Token,
					Permissions.GrantTypes.AuthorizationCode,
					Permissions.GrantTypes.RefreshToken,
					Permissions.ResponseTypes.Code,
					Permissions.Scopes.Email,
					Permissions.Scopes.Profile,
					Permissions.Scopes.Roles
				},
					Requirements =
				{
					Requirements.Features.ProofKeyForCodeExchange
				}
				});
			}
		}

		public Task StopAsync(CancellationToken cancellationToken) => Task.CompletedTask;
	}
}
