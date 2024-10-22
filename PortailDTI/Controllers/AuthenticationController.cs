using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using OpenIddict.Client.AspNetCore;
using static OpenIddict.Abstractions.OpenIddictConstants;

namespace PortailDTI.Controllers
{
    public class AuthenticationController : Controller
    {
        [HttpGet("~/login")]
        public IActionResult LogIn(string returnUrl)
        {
            var properties = new AuthenticationProperties
            {
                RedirectUri = Url.IsLocalUrl(returnUrl) ? returnUrl : "/"
            };

            // Ask the OpenIddict client middleware to redirect the user agent to the identity provider.
            return Challenge(properties, OpenIddictClientAspNetCoreDefaults.AuthenticationScheme);
        }

        [Authorize]
        [HttpPost("~/logout"), ValidateAntiForgeryToken]
        public async Task LogOut(string returnUrl)
        {
            var result = await HttpContext.AuthenticateAsync(CookieAuthenticationDefaults.AuthenticationScheme);

            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);

            var properties = new AuthenticationProperties(new Dictionary<string, string>
            {
                [OpenIddictClientAspNetCoreConstants.Properties.IdentityTokenHint] =
                    result.Properties.GetTokenValue(OpenIddictClientAspNetCoreConstants.Tokens.BackchannelIdentityToken)
            })
            {
                RedirectUri = Url.IsLocalUrl(returnUrl) ? returnUrl : "/"
            };

            await HttpContext.SignOutAsync(OpenIddictClientAspNetCoreDefaults.AuthenticationScheme, properties);
        }

        [AcceptVerbs("GET", "POST"), Route("~/callback/login/{provider}")] 
        public async Task<IActionResult> LogInCallback()
        {
            var result = await HttpContext.AuthenticateAsync(OpenIddictClientAspNetCoreDefaults.AuthenticationScheme);
            if (result.Principal?.Identity is not ClaimsIdentity { IsAuthenticated: true })
            {
                throw new InvalidOperationException("The external authorization data cannot be used for authentication.");
            }

            var claims = result.Principal.Claims.Where(claim => claim.Type == ClaimTypes.NameIdentifier || claim.Type == ClaimTypes.Name
                || claim.Type == Claims.Private.RegistrationId || claim.Type == Claims.Private.ProviderName
                || claim.Type == "http://schemas.microsoft.com/accesscontrolservice/2010/07/claims/identityprovider");

            var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme, ClaimTypes.Name, ClaimTypes.Role);

            var properties = new AuthenticationProperties(result.Properties.Items
                .Where(item => item.Key == ".redirect"
                    || item.Key == OpenIddictClientAspNetCoreConstants.Tokens.BackchannelAccessToken
                    || item.Key == OpenIddictClientAspNetCoreConstants.Tokens.BackchannelIdentityToken
                    || item.Key == OpenIddictClientAspNetCoreConstants.Tokens.RefreshToken)
                .ToDictionary(pair => pair.Key, pair => pair.Value));

            await HttpContext.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme, new ClaimsPrincipal(identity), properties);
            return Redirect(properties.RedirectUri ?? "/");
        }

        [AcceptVerbs("GET", "POST"), Route("~/callback/logout/{provider}")]
        public async Task<IActionResult> LogOutCallback()
        {
            var result = await HttpContext.AuthenticateAsync(OpenIddictClientAspNetCoreDefaults.AuthenticationScheme);
            return Redirect(result?.Properties.RedirectUri ?? "/");
        }
    }
}
