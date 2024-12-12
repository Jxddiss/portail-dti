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
    public class AppointmentsController : ControllerBase
    {
        private readonly ILogger<AppointmentsController> _logger;

        private AppointmentsService _service;

        public AppointmentsController(ILogger<AppointmentsController> logger, AppointmentsService service)
        {
            _logger = logger;
            _service = service;
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> Get([FromRoute] string id)
        {
            return Ok(ApiResponseHelper.Success(await _service.GetById(id), 200));
        }

        [HttpGet("active")]
        public async Task<IActionResult> GetActive()
        {
            return Ok(ApiResponseHelper.Success(await _service.GetActive(), 200));
        }

        [HttpGet]
        public async Task<IActionResult> GetMany([FromQuery] AppointmentFilterParams filterParams)
        {
            return Ok(ApiResponseHelper.Success(await _service.GetAppointments(filterParams), 200));
        }

        [HttpPost]
        public async Task<ActionResult<Appointment>> Create([FromBody] Appointment appointment)
        {
            return Ok(ApiResponseHelper.Success(await _service.Create(appointment), 201));
        }

        [HttpPatch("{id}")]
        public async Task<IActionResult> Patch([FromRoute] string id, [FromBody] AppointmentPatchParams patchParams)
        {
            return Ok(ApiResponseHelper.Success(await _service.PatchAppointment(id, patchParams), 200));
        }
    }
}
