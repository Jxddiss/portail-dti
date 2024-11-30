using System.Net.Http;
using System.Net.Http.Json;
using System.Threading.Tasks;
using System.Collections.Generic;
using SharedClasses;

namespace MudBlazorPortailDTI.Services
{
    public class CoursService
    {
        private readonly HttpClient _httpClient;

        public CoursService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<List<CoursDTO>> GetAllCoursAsync()
        {
            return await _httpClient.GetFromJsonAsync<List<CoursDTO>>("https://localhost:7295/api/Cours");
        }
    }
}