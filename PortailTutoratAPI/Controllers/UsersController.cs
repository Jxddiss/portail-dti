using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortailTutoratAPI.Models;
using PortailTutoratAPI.Services;
using SharedClasses;
using System.Net.Http.Headers;
using System.Net.Http;

namespace PortailTutoratAPI.Controllers
{
	[Authorize]
	[ApiController]
    [Route("[controller]")]
    public class UsersController : ControllerBase
    {
        private readonly ILogger<UsersController> _logger;

        private UsersService _service;

        public UsersController(ILogger<UsersController> logger, UsersService service)
        {
            _logger = logger;
            _service = service;
        }

        [HttpGet("/users/all")]
        public async Task<ActionResult<List<UserDTO?>>> GetAllUsers()
        {
            return Ok(ApiResponseHelper.Success(await _service.GetAllUsers(), 200));
        }

        [HttpGet]
        public async Task<ActionResult<UserDTO?>> GetUser([FromQuery] string userId)
        {
            return Ok(ApiResponseHelper.Success(await _service.GetUserInfo(userId), 200));
        }

        [HttpGet("/users/role/{role}")]
        public async Task<ActionResult<List<UserDTO?>>> GetAllByRole([FromRoute] string role)
        {
            return Ok(ApiResponseHelper.Success(await _service.GetAllUsersByRole(role), 200));
        }
    }
}
