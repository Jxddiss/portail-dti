using OpenIddict.Abstractions;
using AuthPortal.Data;
using static OpenIddict.Abstractions.OpenIddictConstants;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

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
				new Uri("https://localhost:3000/")
			},
				PostLogoutRedirectUris =
			{
				new Uri("https://localhost:3000/")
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
                ClientSecret = "901564A5-E7FE-42CB-B10D-61EF6A8F3654",
                ConsentType = ConsentTypes.Explicit,
                DisplayName = "Tutorat API",
                RedirectUris =
            {
                new Uri("https://localhost:7241/swagger/oauth2-redirect.html")
            },
                PostLogoutRedirectUris =
            {
                new Uri("https://localhost:7241/ressources")
            },
                Permissions =
            {
                Permissions.Endpoints.Authorization,
                Permissions.Endpoints.Logout,
                Permissions.Endpoints.Token,
                Permissions.GrantTypes.AuthorizationCode,
                Permissions.ResponseTypes.Code,
                Permissions.Scopes.Email,
                Permissions.Scopes.Profile,
                Permissions.Scopes.Roles,
                "scp:apitutorat"
            }
            });

			await SeedUsers();

        }

		public async Task SeedUsers()
		{
			await using var scope = _serviceProvider.CreateAsyncScope();
			var userManager = scope.ServiceProvider.GetRequiredService<UserManager<ApplicationUser>>();
			var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();

			// Define the roles
			var roles = new[] { "Admin", "Etudiant", "Enseignant", "Tuteur", "ResponsableTuteur" };

			// Ensure roles exist
			foreach (var role in roles)
			{
				if (!await roleManager.RoleExistsAsync(role))
				{
					await roleManager.CreateAsync(new IdentityRole(role));
				}
			}

			// Define default users with potential multiple roles
			var defaultUsers = new List<(string Id, string UserName, string Email, string Prénom, string Nom, string[] Roles)>
			{
				("d3f1c36e-0b75-4f54-901e-cf239ba877e7", "admin", "admin@example.com", "Ali", "Ben", new[] { "Admin" }),

				("3a20f3d1-24b4-4b9e-8a2c-431e5f2c8d29", "tekeu", "2135894@example.com", "Teddy Cabrel", "Ekeu Mbouatchi", new[] { "Etudiant" }),
				("5c4afbdc-147a-4d48-87f3-2bf5b0dc9829", "abenkarrouch", "2234797@example.com", "Ali", "Benkarrouch", new[] { "Etudiant", "Tuteur" }),
				("8f3e59c1-6672-42e6-a9fd-2c9ef3f58251", "nrainvillejacques", "1875595@example.com", "Nicholson", "Rainville Jacques", new[] { "Etudiant", "Tuteur" }),
				("ac3e2f45-f39f-42f7-babc-c9c76d8e6ab4", "plafrance1", "1690775@example.com", "Philippe", "Lafrance", new[] { "Etudiant" }),
				("b913ccf7-3d94-4f94-b3b2-8e928f5c66df", "mnguyen", "1245789@example.com", "Minh", "Nguyen", new[] { "Etudiant" }),
				("d20fb7f2-fc62-4cbb-b8a7-4e6e6b7f6af4", "jsmith", "jsmith@example.com", "Jessica", "Smith", new[] { "Etudiant", "Tuteur" }),
				("e7936d64-c1ef-4b27-a7f8-2f9e55b2c2a9", "kpatel", "kpatel@example.com", "Karan", "Patel", new[] { "Etudiant" }),
				("fb0d7a24-5e4d-4e79-843c-2c939b7f9bfc", "amartinez", "amartinez@example.com", "Anna", "Martinez", new[] { "Etudiant", "Tuteur" }),
				("b9c9d5a3-382a-4c55-826c-cc7b2a5ed8fc", "mbrown", "mbrown@example.com", "Michael", "Brown", new[] { "Etudiant" }),
				("ea7f9c2b-7af4-4d27-bfc7-cb5e9a3b28ef", "jdoe", "jdoe@example.com", "John", "Doe", new[] { "Etudiant", "Tuteur" }),
				("ab5c7f3a-c9ef-4f5d-9b2c-2c5e6d8fa9cb", "lwilson", "lwilson@example.com", "Liam", "Wilson", new[] { "Etudiant", "Tuteur" }),
				("c27f9b6e-f5a7-4ec8-b9a3-2c7fb5d8ec29", "arocha", "arocha@example.com", "Angela", "Rocha", new[] { "Etudiant", "Tuteur" }),

				("da3f5d7c-1f4c-498a-8f24-cbc29b7e7ec8", "plafrance", "plafrance@example.com", "Patrick", "Lafrance", new[] { "Enseignant", "ResponsableTuteur" }),
				("ec73b8a4-fbaf-474d-8c67-2b7e8bfa6ac7", "dahamada", "dahamada@example.com", "Dini", "Ahamada", new[] { "Enseignant" }),
				("af9c47db-267c-4efb-b7fc-5ebfb6a6eac5", "sleblanc", "leblancs@example.com", "Sophie", "LeBlanc", new[] { "Enseignant" }),
				("c7b2a4e5-f2bf-4b28-9b7e-6fba2c59b6e3", "jrobinson", "robinsonj@example.com", "James", "Robinson", new[] { "Enseignant" }),
				("9fa27b8c-f6ec-4db7-bafc-3c72f5b28af4", "kwong", "wongk@example.com", "Karen", "Wong", new[] { "Enseignant" }),
				("5afc9b7c-8f24-4cfa-b7e6-b27e5c8fa9ec", "dgarcia", "garciad@example.com", "Daniel", "Garcia", new[] { "Enseignant" }),
			};

			// Create users and assign roles
			foreach (var (id, userName, email, prénom, nom, rolesForUser) in defaultUsers)
			{
				var user = await userManager.FindByNameAsync(userName);
				if (user == null)
				{
					user = new ApplicationUser
					{
						Id = id,
						UserName = userName,
						Email = email,
						Prénom = prénom,
						Nom = nom,
						Avatar = $"https://robohash.org/{prénom}",
						EmailConfirmed = true // Mark email as confirmed
					};

					var result = await userManager.CreateAsync(user, "Password123!");
					if (result.Succeeded)
					{
						// Assign multiple roles
						foreach (var role in rolesForUser)
						{
							if (!await userManager.IsInRoleAsync(user, role))
							{
								await userManager.AddToRoleAsync(user, role);
							}
						}
					}
					else
					{
						throw new Exception($"Failed to create user {userName}: {string.Join(", ", result.Errors.Select(e => e.Description))}");
					}
				}
				else
				{
					foreach (var role in rolesForUser)
					{
						if (!await userManager.IsInRoleAsync(user, role))
						{
							await userManager.AddToRoleAsync(user, role);
						}
					}
				}
			}
		}

		public Task StopAsync(CancellationToken cancellationToken) => Task.CompletedTask;
	}
}
