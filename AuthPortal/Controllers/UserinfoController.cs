using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using OpenIddict.Abstractions;
using AuthPortal.Data;
using Microsoft.EntityFrameworkCore;
using OpenIddict.Server.AspNetCore;
using static OpenIddict.Abstractions.OpenIddictConstants;
using SharedClasses;
using OpenIddict.Validation.AspNetCore;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;

namespace AuthPortal.Controllers
{
    
    public class UserinfoController : Controller
	{
		private readonly UserManager<ApplicationUser> _userManager;
        private readonly IUserStore<ApplicationUser> _userStore;

        public UserinfoController(UserManager<ApplicationUser> userManager, 
            IUserStore<ApplicationUser> userStore)
        { 
			_userManager = userManager;
            _userStore = userStore;
        }
        //
        // GET: /api/userinfo
        [Authorize(AuthenticationSchemes = OpenIddictServerAspNetCoreDefaults.AuthenticationScheme)]
        [HttpGet("~/connect/userinfo"), HttpPost("~/connect/userinfo"), Produces("application/json")]
		public async Task<IActionResult> Userinfo()
		{
			var user = await _userManager.FindByIdAsync(User.GetClaim(Claims.Subject));
			if (user is null)
			{
				return Challenge(
					authenticationSchemes: OpenIddictServerAspNetCoreDefaults.AuthenticationScheme,
					properties: new AuthenticationProperties(new Dictionary<string, string>
					{
						[OpenIddictServerAspNetCoreConstants.Properties.Error] = Errors.InvalidToken,
						[OpenIddictServerAspNetCoreConstants.Properties.ErrorDescription] =
							"The specified access token is bound to an account that no longer exists."
					}));
			}

			var claims = new Dictionary<string, object>(StringComparer.Ordinal)
			{
				// Note: the "sub" claim is a mandatory claim and must be included in the JSON response.
				[Claims.Subject] = await _userManager.GetUserIdAsync(user)
			};

			if (User.HasScope(Scopes.Email))
			{
				claims[Claims.Email] = await _userManager.GetEmailAsync(user);
				claims[Claims.EmailVerified] = await _userManager.IsEmailConfirmedAsync(user);
			}

			if (User.HasScope(Scopes.Phone))
			{
				claims[Claims.PhoneNumber] = await _userManager.GetPhoneNumberAsync(user);
				claims[Claims.PhoneNumberVerified] = await _userManager.IsPhoneNumberConfirmedAsync(user);
			}

			if (User.HasScope(Scopes.Roles))
			{
				claims[Claims.Role] = await _userManager.GetRolesAsync(user);
			}

			if (User.HasScope(Scopes.Profile))
            {
                claims[Claims.GivenName] = user.Prénom;
                claims[Claims.FamilyName] = user.Nom;
                claims[Claims.Picture] = user.Avatar;
            }

            // Note: the complete list of standard claims supported by the OpenID Connect specification
            // can be found here: http://openid.net/specs/openid-connect-core-1_0.html#StandardClaims
            return Ok(claims);
		}

        [Authorize(AuthenticationSchemes = OpenIddictValidationAspNetCoreDefaults.AuthenticationScheme)]
        [HttpGet("~/api/userinfo/{id}"), Produces("application/json")]
        public async Task<ActionResult<UserDTO>> GetUser(string id)
        {
            var user = await _userManager.FindByIdAsync(id);
            if (user == null) return NotFound();

            return new UserDTO
            {
                Id = user.Id,
                UserName = user.UserName ?? "",
                Email = user.Email ?? "",
                Avatar = user.Avatar,
                Nom = user.Nom,
                Prénom = user.Prénom
            };
        }

        [Authorize(AuthenticationSchemes = OpenIddictValidationAspNetCoreDefaults.AuthenticationScheme)]
        [HttpPost("~/api/userinfo/batch"), Produces("application/json")]
        public async Task<ActionResult<List<UserDTO>>> GetUsers([FromBody] string[] userIds)
        {
            var users = new List<UserDTO>();
            foreach (var id in userIds.Distinct())
            {
                var user = await _userManager.FindByIdAsync(id);
                if (user != null)
                {
                    users.Add(new UserDTO
                    {
                        Id = user.Id,
                        UserName = user.UserName ?? "",
                        Email = user.Email ?? "",
                        Avatar = user.Avatar,
                        Nom = user.Nom,
                        Prénom = user.Prénom
                    });
                }
            }
            return users;
        }

        [Authorize(AuthenticationSchemes = OpenIddictValidationAspNetCoreDefaults.AuthenticationScheme)]
        [HttpGet("~/api/userinfo/role/{roleName}"), Produces("application/json")]
        public async Task<ActionResult<List<UserDTO>>> GetUsersByRole([FromRoute] string roleName)
        {
            var users = await _userManager.GetUsersInRoleAsync(roleName);
            var userDTOs = users.Select(user => new UserDTO
            {
                Id = user.Id,
                UserName = user.UserName ?? "",
                Email = user.Email ?? "",
                Avatar = user.Avatar,
                Nom = user.Nom,
                Prénom = user.Prénom
            }).ToList();

            return userDTOs;
        }

        [Authorize(AuthenticationSchemes = OpenIddictValidationAspNetCoreDefaults.AuthenticationScheme)]
        [HttpGet("~/api/userinfo"), Produces("application/json")]
        public async Task<ActionResult<List<UserDTO>>> GetAllUsers()
        {
	        var users = await _userManager.Users.ToListAsync();
	        var userDTOs = users.Select(user => new UserDTO
	        {
		        Id = user.Id,
		        UserName = user.UserName ?? "",
		        Email = user.Email ?? "",
		        Avatar = user.Avatar,
		        Nom = user.Nom,
		        Prénom = user.Prénom
	        }).ToList();

	        return userDTOs;
        }

        [Authorize(AuthenticationSchemes = OpenIddictValidationAspNetCoreDefaults.AuthenticationScheme)]
        [HttpPost("~/api/userinfo/createmany"), Produces("application/json")]
        public async Task<ActionResult<List<UserDTO>>> CreateManyUsers([FromBody] List<UserDTO> users)
        {
            var listDtos = new List<UserDTO>();
            foreach (var userDTO in users) 
            {
                var existingUser = await _userManager.FindByEmailAsync(userDTO.Email);
                if (existingUser != null) {
                    userDTO.AuthServerId = existingUser.Id;
                    userDTO.Id = existingUser.Id;
                    
                    if (string.IsNullOrEmpty(existingUser.UserName)) {
                        userDTO.UserName = existingUser.UserName;
                    }

                    if (string.IsNullOrEmpty(userDTO.Avatar)) {
                        userDTO.Avatar = existingUser.Avatar;
                    }

                    listDtos.Add(userDTO);
                }
                else
                {
                    var userName = $"{userDTO.Prénom.Substring(0, 1).ToLower()}{RemoveSpecialChars(userDTO.Nom).ToLower()}";
                    
                    userName = await VerifyUserName(userName, 0);
                    var newUser = new ApplicationUser
                    {
                        Id = Guid.NewGuid().ToString(),
                        Prénom = userDTO.Prénom,
                        Nom = userDTO.Nom,
                        Avatar = $"https://robohash.org/{userDTO.Prénom}",
                        EmailConfirmed = true,
                        Email = userDTO.Email
                    };
                    await _userStore.SetUserNameAsync(newUser, userName, CancellationToken.None);

                    var result = await _userManager.CreateAsync(newUser, "Password123!");
                    if (result.Succeeded)
                    {
                        await _userManager.AddToRoleAsync(newUser, "Etudiant");
                        userDTO.AuthServerId = newUser.Id;
                        userDTO.Id = newUser.Id;
                        userDTO.UserName = userName;
                        userDTO.Avatar = newUser.Avatar;
                        listDtos.Add(userDTO);
                    }
                }
            }

            return listDtos;
        }

        private string RemoveSpecialChars(string username)
        {
            return new string(username.Where(c => Char.IsLetterOrDigit(c)).ToArray());
        }

        private async Task<string> VerifyUserName(string username, int count)
        {
            var existingUserName = await _userManager.FindByNameAsync(username);
            if (existingUserName == null)
            {
                return username;
            }
            else
            {
                return await VerifyUserName($"{username}{count}", count+1);
            }
        }

    }
}
