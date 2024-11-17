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
			var scopemanager = scope.ServiceProvider.GetRequiredService<IOpenIddictScopeManager>();

			var apiScope = await scopemanager.FindByNameAsync("apitutorat");

			if (apiScope != null)
			{
				await scopemanager.DeleteAsync(apiScope);
			}

			await scopemanager.CreateAsync(new OpenIddictScopeDescriptor
			{
				DisplayName = "Api Tutorat scope",
				Name = "apitutorat",
				Resources =
				{
					"apitutorat"
				}
			});


			var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
			await context.Database.EnsureCreatedAsync();

			var manager = scope.ServiceProvider.GetRequiredService<IOpenIddictApplicationManager>();

			var clientMvc = await manager.FindByClientIdAsync("client-mvc");
			if (clientMvc is not null)
			{
				await manager.DeleteAsync(clientMvc);
            }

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
			
			var clientBlazor = await manager.FindByClientIdAsync("client-blazor");
            if (clientBlazor is not null)
            {
                await manager.DeleteAsync(clientBlazor);
            }
            
            await manager.CreateAsync(new OpenIddictApplicationDescriptor
            {
                ClientId = "client-blazor",
                ConsentType = ConsentTypes.Implicit,
                DisplayName = "Blazor client application",
                RedirectUris =
            {
                new Uri("https://localhost:7131/signin-oidc")
            },
                PostLogoutRedirectUris =
            {
                new Uri("https://localhost:7131/signout-callback-oidc")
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
            
			var clientReact = await manager.FindByClientIdAsync("client-react");
            if (clientReact is not null)
            {
                await manager.DeleteAsync(clientReact);
            }
            
            await manager.CreateAsync(new OpenIddictApplicationDescriptor
			{
				ClientId = "client-react",
				ConsentType = ConsentTypes.Implicit,
				DisplayName = "React client application",
				RedirectUris =
			{
				new Uri("http://localhost:3000/")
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
				Permissions.Scopes.Roles,
				"scp:apitutorat",
			},
				Requirements =
			{
				Requirements.Features.ProofKeyForCodeExchange
			}
			});

            var apiTutorat = await manager.FindByClientIdAsync("apitutorat");
            if (apiTutorat is not null)
            {
                await manager.DeleteAsync(apiTutorat);
            }

            await manager.CreateAsync(new OpenIddictApplicationDescriptor
            {
                ClientId = "apitutorat",
                DisplayName = "Tutorat API",
                RedirectUris =
            {
                new Uri("http://localhost:7241/")
            },
                PostLogoutRedirectUris =
            {
                new Uri("http://localhost:7241/")
            },
                Permissions =
            {
                Permissions.Endpoints.Introspection,
                Permissions.GrantTypes.ClientCredentials,
                "scp:apitutorat"
            }
            });

        }

		public Task StopAsync(CancellationToken cancellationToken) => Task.CompletedTask;
	}
}
