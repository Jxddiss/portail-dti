using Microsoft.Extensions.Caching.Memory;
using SharedClasses;
using Microsoft.AspNetCore.Authentication;
using System.Net.Http.Headers;

namespace MudBlazorPortailDTI.Services
{
    public class UserService
    {
        private readonly HttpClient _httpClient;
        private readonly IMemoryCache _cache;
        private readonly ILogger<UserService> _logger;
        private readonly IHttpContextAccessor _httpContextAccessor;

        public UserService(
            HttpClient httpClient,
            IMemoryCache cache,
            ILogger<UserService> logger,
            IHttpContextAccessor httpContextAccessor)
        {
            _httpClient = httpClient;
            _cache = cache;
            _logger = logger;
            _httpContextAccessor = httpContextAccessor;
        }

        public async Task<UserDTO> GetUserInfo(string userId)
        {

            var cacheKey = $"user_{userId}";
            if (_cache.TryGetValue(cacheKey, out UserDTO cachedUser))
                return cachedUser;

            _httpClient.DefaultRequestHeaders.Authorization =
                new AuthenticationHeaderValue("Bearer", await GetToken());

            var response = await _httpClient.GetAsync($"api/userinfo/{userId}");
            _logger.LogInformation("Response status: {Status}", response.StatusCode);
            if (response.IsSuccessStatusCode)
            {
                var user = await response.Content.ReadFromJsonAsync<UserDTO>();
                _cache.Set(cacheKey, user, TimeSpan.FromMinutes(5));
                return user;
            }

            return null;
        }

        public async Task<List<UserDTO>> GetUsersInfo(IEnumerable<string> userIds)
        {
            var distinctIds = userIds.Distinct().ToList();
            var result = new List<UserDTO>();
            var idsToFetch = new List<string>();

            foreach (var id in distinctIds)
            {
                var cacheKey = $"user_{id}";
                if (_cache.TryGetValue(cacheKey, out UserDTO cachedUser))
                {
                    result.Add(cachedUser);
                }
                else
                {
                    idsToFetch.Add(id);
                }
            }

            if (idsToFetch.Any())
            {
                try
                {
                    _httpClient.DefaultRequestHeaders.Authorization =
                        new AuthenticationHeaderValue("Bearer", await GetToken());

                    var response = await _httpClient.PostAsJsonAsync("api/userinfo/batch", idsToFetch);
                    _logger.LogInformation("Response status: {Status}", response.StatusCode);
                    if (response.IsSuccessStatusCode)
                    {
                        var fetchedUsers = await response.Content.ReadFromJsonAsync<List<UserDTO>>();
                        foreach (var user in fetchedUsers)
                        {
                            _cache.Set($"user_{user.Id}", user, TimeSpan.FromMinutes(5));
                            result.Add(user);
                        }
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Error fetching batch user info for {Count} users", idsToFetch.Count);
                }
            }

            return result;
        }

        private async Task<string> GetToken()
            => await _httpContextAccessor.HttpContext.GetTokenAsync("access_token");

    }
}
