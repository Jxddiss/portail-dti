using Microsoft.Extensions.Caching.Memory;
using SharedClasses;
using Microsoft.AspNetCore.Authentication;
using System.Net.Http.Headers;
using Microsoft.AspNetCore.Components.Forms;
using System.Globalization;
using CsvHelper;
using CsvHelper.Configuration;
using MudBlazorPortailDTI.Data;
using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Models;
using System.Text;

namespace MudBlazorPortailDTI.Services
{
    public class UserService
    {
        private readonly HttpClient _httpClient;
        private readonly IMemoryCache _cache;
        private readonly ILogger<UserService> _logger;
        private readonly IHttpContextAccessor _httpContextAccessor;
        private readonly ApplicationDbContext _context;

        public UserService(
            HttpClient httpClient,
            IMemoryCache cache,
            ILogger<UserService> logger,
            IHttpContextAccessor httpContextAccessor,
            ApplicationDbContext context)
        {
            _httpClient = httpClient;
            _cache = cache;
            _logger = logger;
            _httpContextAccessor = httpContextAccessor;
            _context = context;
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

        public async Task<IList<UserDTO>> GetOrCreateManyUsers(IBrowserFile newStudentFile)
        {
            var result = new List<UserDTO>();
            try
            {
                using var stream = newStudentFile.OpenReadStream();
                if (newStudentFile.ContentType == "text/csv")
                {
                    result = await ReadFromCsv(stream);
                    var token = await GetToken();
                    if (token == null)
                    {
                        _logger.LogError("Token is null");
                        throw new Exception("Token is null");
                    }

                    _httpClient.DefaultRequestHeaders.Authorization =
                        new AuthenticationHeaderValue("Bearer", token);

                    var response = await _httpClient.PostAsJsonAsync("api/userinfo/createmany", result);
                    if (!response.IsSuccessStatusCode)
                    {
                        _logger.LogError("Error creating batch users info, status code : {statusCode}", response.StatusCode);
                        throw new Exception("Error creating batch users");
                    }

                    var fetchedUsers = await response.Content.ReadFromJsonAsync<List<UserDTO>>();
                    if (fetchedUsers != null)
                    {
                        foreach (var user in fetchedUsers)
                        {
                            var existingDbUser = await _context.Users.FirstOrDefaultAsync(u=>u.AuthServerId == user.Id);
                            if (existingDbUser == null)
                            {
                                var newUser = new DTIUser
                                {
                                    AuthServerId = user.Id,
                                };
                                _context.Users.Add(newUser);
                                _context.SaveChanges();
                            }
                            var cacheKey = $"user_{user.Id}";
                            _cache.Set(cacheKey, user, TimeSpan.FromMinutes(5));
                        }
                        return fetchedUsers;
                    }
                }
                else
                {
                    throw new NotSupportedException("Only CSV formats is supported.");
                }
            }
            catch (Exception ex) {
                _logger.LogError($"Failed to create many users : {ex.Message}");
            }
            return new List<UserDTO>();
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


        private async Task<List<UserDTO>> ReadFromCsv(Stream csvStream)
        {
            var users = new List<UserDTO>();
            using var reader = new StreamReader(csvStream);
            using var csv = new CsvReader(reader, new CsvConfiguration(CultureInfo.InvariantCulture)
            {
                Delimiter = ";",
                Encoding = Encoding.UTF8
            });


            csv.Context.RegisterClassMap<UserDTOMap>();

            var records = csv.GetRecordsAsync<UserDTO>();
            await foreach (var user in records)
            {
                users.Add(user);
            }

            return users;
        }

        public sealed class UserDTOMap : ClassMap<UserDTO>
        {
            public UserDTOMap()
            {
                Map(m => m.Nom).Name("Nom");
                Map(m => m.Prénom).Name("Prénom");
                Map(m => m.Email).Name("Email");
            }
        }

    }
}
