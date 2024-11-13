using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PortailTutoratAPI.Controllers
{
    [Authorize("ReadAccess")]
    [ApiController]
    [Route("[controller]")]
    public class AppointmentsController : ControllerBase
    {
        private static readonly string[] Summaries = new[]
        {
            "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
        };

        private readonly ILogger<WeatherForecastController> _logger;

        public AppointmentsController(ILogger<WeatherForecastController> logger)
        {
            _logger = logger;
        }

        [HttpGet(Name = "appointments")]
        public IEnumerable<WeatherForecast> Get()
        {
            if (Request.Cookies.TryGetValue(".AspNetCore.Identity.Application", out var token))
            {
                _logger.LogInformation($"Token from cookie: {token}");
            }
            else
            {
                _logger.LogWarning("Token cookie not found.");
            }

            return Enumerable.Range(1, 5).Select(index => new WeatherForecast
            {
                Date = DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
                TemperatureC = Random.Shared.Next(-20, 55),
                Summary = Summaries[Random.Shared.Next(Summaries.Length)]
            })
            .ToArray();
        }
    }
}
