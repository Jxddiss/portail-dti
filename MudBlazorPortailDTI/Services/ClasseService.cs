using System.Net.Http;
using System.Net.Http.Json;
using System.Threading.Tasks;
using System.Collections.Generic;
using SharedClasses;

namespace MudBlazorPortailDTI.Services
{
    public class ClasseService
    {
        private readonly HttpClient _httpClient;

        public ClasseService(HttpClient httpClient)
        {
            _httpClient = httpClient;
        }

        public async Task<List<ClasseDTO>> GetAllClassesAsync()
        {
            return await _httpClient.GetFromJsonAsync<List<ClasseDTO>>("https://localhost:7295/api/Classes");
        }
        
        public async Task<ClasseDTO> GetClasseByIdAsync(string id)
        {
            try
            {
                var response = await _httpClient.GetAsync($"https://localhost:7295/api/Classes/{id}");
                response.EnsureSuccessStatusCode();
                return await response.Content.ReadFromJsonAsync<ClasseDTO>();
            }
            catch (HttpRequestException ex) when (ex.StatusCode == System.Net.HttpStatusCode.NotFound)
            {                
                Console.WriteLine(id);
                return null;
            }
        }
    }
}