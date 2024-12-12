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
    public class CommentsController : ControllerBase
    {
        private readonly ILogger<AppointmentsController> _logger;

        private CommentsService _service;

        public CommentsController(ILogger<AppointmentsController> logger, CommentsService service)
        {
            _logger = logger;
            _service = service;
        }

        [HttpGet("{appointmentId}")]
        public async Task<IActionResult> GetManyByAppointmentId([FromRoute] string appointmentId)
        {
            return Ok(ApiResponseHelper.Success(await _service.GetCommentsFromAppointmentId(appointmentId), 200));
        }

        [HttpPost]
        public async Task<ActionResult<Comment>> Create([FromBody] Comment comment)
        {
            return Ok(ApiResponseHelper.Success(await _service.CreateComment(comment), 201));
        }

        [HttpPut]
        public async Task<ActionResult<Comment>> Update([FromBody] Comment comment)
        {
            return Ok(ApiResponseHelper.Success(await _service.UpdateComment(comment), 200));
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult<Comment>> Delete([FromRoute] string id)
        {
            return Ok(ApiResponseHelper.Success(await _service.Delete(id), 204));
        }
    }
}
