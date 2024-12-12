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

        public async Task<List<ClasseDTO>> GetAllUsersClassesAsync(string userid)
        {
            return await _httpClient.GetFromJsonAsync<List<ClasseDTO>>("https://localhost:7295/api/Classes/student/" + userid);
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

        public async Task AddStudentToClasseAsync(string classeId, string studentId)
        {
            var response = await _httpClient.PostAsJsonAsync($"https://localhost:7295/api/Classes/{classeId}/AddStudent", new { StudentId = studentId });
            response.EnsureSuccessStatusCode();
        }
        
        public async Task AddClasseAsync(ClasseDTO classe)
        {
            var response = await _httpClient.PostAsJsonAsync("https://localhost:7295/api/Classes", classe);
            response.EnsureSuccessStatusCode();
        }
        public async Task DeleteClasseAsync(string id)
        {
            var response = await _httpClient.DeleteAsync($"https://localhost:7295/api/Classes/{id}");
            response.EnsureSuccessStatusCode();
        }
    }
}