using Microsoft.AspNetCore.Authentication.OpenIdConnect;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authentication.Cookies;

namespace MudBlazorPortailDTI.Controllers
{
    public class Account : Controller
    {
        [HttpGet("~/authentication/login")]
        public IActionResult Login( string ReturnUrl = "/" )
        {
            return Challenge( new AuthenticationProperties { RedirectUri = ReturnUrl },
                             OpenIdConnectDefaults.AuthenticationScheme );
        }

        [HttpGet("~/authentication/logout")]
        public IActionResult Logout( string ReturnUrl = "/" )
        {
            return SignOut(new AuthenticationProperties { RedirectUri = ReturnUrl },
                           CookieAuthenticationDefaults.AuthenticationScheme,
                           OpenIdConnectDefaults.AuthenticationScheme);
        }
    }
}
