using Microsoft.Extensions.Caching.Memory;
using SharedClasses;
using Microsoft.AspNetCore.Authentication;
using System.Net.Http.Headers;

namespace PortailTutoratAPI.Services
{
    public class UsersService
    {
        private readonly HttpClient _httpClient;
        private readonly IMemoryCache _cache;
        private readonly ILogger<UsersService> _logger;
        private readonly IHttpContextAccessor _httpContextAccessor;

        public UsersService(
            HttpClient httpClient,
            IMemoryCache cache,
            ILogger<UsersService> logger,
            IHttpContextAccessor httpContextAccessor)
        {
            _httpClient = httpClient;
            _cache = cache;
            _logger = logger;
            _httpContextAccessor = httpContextAccessor;
        }
        public async Task<List<UserDTO?>> GetAllUsers()
        {
            var token = await GetToken();
            if (token == null)
            {
                _logger.LogError("Token is null");
                return new List<UserDTO?>();
            }

            _httpClient.DefaultRequestHeaders.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            var response = await _httpClient.GetAsync("api/userinfo");
            if (!response.IsSuccessStatusCode)
            {
                _logger.LogError("Error fetching all users, status code : {statusCode}", response.StatusCode);
                return new List<UserDTO?>();
            }

            var users = await response.Content.ReadFromJsonAsync<List<UserDTO>>();
            if (users != null)
            {
                return users;
            }

            return new List<UserDTO?>();
        }

        public async Task<List<UserDTO?>> GetAllUsersByRole(string roleName)
        {
            var token = await GetToken();
            if (token == null)
            {
                _logger.LogError("Token is null");
                return new List<UserDTO?>();
            }

            _httpClient.DefaultRequestHeaders.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            var response = await _httpClient.GetAsync($"api/userinfo/role/{roleName}");
            if (!response.IsSuccessStatusCode)
            {
                _logger.LogError("Error fetching all users by role, status code : {statusCode}", response.StatusCode);
                return new List<UserDTO?>();
            }

            var users = await response.Content.ReadFromJsonAsync<List<UserDTO>>();
            if (users != null)
            {
                return users;
            }

            return new List<UserDTO?>();
        }

        public async Task<UserDTO?> GetUserInfo(string userId)
        {
            var cacheKey = $"user_{userId}";
            if (_cache.TryGetValue(cacheKey, out UserDTO? cachedUser))
                return cachedUser;

            var token = await GetToken();
            if (token == null)
            {
                _logger.LogError("Token is null");
                return null;
            }

            _httpClient.DefaultRequestHeaders.Authorization =
                new AuthenticationHeaderValue("Bearer", token);

            var response = await _httpClient.GetAsync($"api/userinfo/{userId}");
            if (!response.IsSuccessStatusCode)
            {
                _logger.LogError("Error fetching user info, status code : {statusCode}", response.StatusCode);
                return null;
            }

            var user = await response.Content.ReadFromJsonAsync<UserDTO>();
            if (user != null)
            {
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
                if (_cache.TryGetValue(cacheKey, out UserDTO? cachedUser))
                {
                    if (cachedUser != null)
                    {
                        result.Add(cachedUser);
                    }
                }
                else
                {
                    idsToFetch.Add(id);
                }
            }

            if (idsToFetch.Count > 0)
            {
                try
                {
                    var token = await GetToken();
                    if (token == null)
                    {
                        _logger.LogError("Token is null");
                        throw new Exception("Token is null");
                    }

                    _httpClient.DefaultRequestHeaders.Authorization =
                        new AuthenticationHeaderValue("Bearer", token);

                    var response = await _httpClient.PostAsJsonAsync("api/userinfo/batch", idsToFetch);
                    if (!response.IsSuccessStatusCode)
                    {
                        _logger.LogError("Error fetching batch user info, status code : {statusCode}", response.StatusCode);
                        throw new Exception("Error fetching batch user info");
                    }

                    var fetchedUsers = await response.Content.ReadFromJsonAsync<List<UserDTO>>();
                    if (fetchedUsers != null)
                    {
                        foreach (var user in fetchedUsers)
                        {
                            var cacheKey = $"user_{user.Id}";
                            _cache.Set(cacheKey, user, TimeSpan.FromMinutes(5));
                        }
                        result.AddRange(fetchedUsers);
                    }
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Error fetching batch user info for {Count} users", idsToFetch.Count);
                }
            }

            return result;
        }

        private async Task<string?> GetToken()
        {
            var context = _httpContextAccessor.HttpContext;
            if (context == null)
            {
                _logger.LogError("HttpContext is null");
                return null;
            }
            return await context.GetTokenAsync("access_token");
        }
    }
}
