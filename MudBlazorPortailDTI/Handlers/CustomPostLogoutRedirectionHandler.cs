using OpenIddict.Client;
using static OpenIddict.Client.OpenIddictClientEvents;

namespace MudBlazorPortailDTI.Handlers
{
    public class CustomPostLogoutRedirectionHandler : IOpenIddictClientHandler<ApplyPostLogoutRedirectionResponseContext>
    {
        private readonly IHttpContextAccessor _httpContextAccessor;
        private readonly ILogger<CustomPostLogoutRedirectionHandler> _logger;

        public CustomPostLogoutRedirectionHandler(IHttpContextAccessor httpContextAccessor, ILogger<CustomPostLogoutRedirectionHandler> logger)
        {
            _httpContextAccessor = httpContextAccessor;
            _logger = logger;
        }

        public ValueTask HandleAsync(ApplyPostLogoutRedirectionResponseContext context)
        {
            var httpContext = _httpContextAccessor.HttpContext;
            _logger.LogInformation("Processing post-logout redirection.");

            if (httpContext == null)
            {
                _logger.LogError("HttpContext is null, cannot redirect.");
                return default;
            }

            // Retrieve the PostLogoutRedirectUri from the OpenIddict context
            var postLogoutRedirectUri = context.Request?.PostLogoutRedirectUri;
            if (!string.IsNullOrEmpty(postLogoutRedirectUri))
            {
                _logger.LogInformation("Redirecting to {PostLogoutRedirectUri}.", postLogoutRedirectUri);
                httpContext.Response.Redirect(postLogoutRedirectUri);
            }
            else
            {
                _logger.LogInformation("No PostLogoutRedirectUri specified, redirecting to home page.");
                httpContext.Response.Redirect("/");
            }

            // Mark the request as handled to avoid the InvalidOperationException
            context.HandleRequest();

            return default;
        }
    }
}
