using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;
using OpenIddict.Abstractions;
using PortailTutoratAPI.Models;
using PortailTutoratAPI.Services;
using System.Security.Claims;

namespace PortailTutoratAPI.Controllers
{
    [Authorize]
    [ApiController]
    [Route("[controller]")]
    public class FilesController : ControllerBase
    {
        private readonly ILogger<AppointmentsController> _logger;

        private FilesService _service;

        public FilesController(ILogger<AppointmentsController> logger, FilesService service)
        {
            _logger = logger;
            _service = service;
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetFilesFromAppointmentId([FromRoute] string id)
        {
            return Ok(ApiResponseHelper.Success(await _service.GetFilesFromAppointmentId(id), 200));
        }

        [HttpPost("{appointmentId}")]
        public async Task<ActionResult<Appointment>> CreateManyForAppointment([FromRoute] string appointmentId, [FromForm] List<IFormFile> files)
        {
            return Ok(ApiResponseHelper.Success(await _service.CreateManyForAppointment(appointmentId, files), 201));
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete([FromRoute] string id)
        {
            return Ok(ApiResponseHelper.Success(await _service.Delete(id), 204));
        }
    }
}
