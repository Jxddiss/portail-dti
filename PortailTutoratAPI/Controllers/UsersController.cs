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

        [HttpGet]
        public async Task<ActionResult<List<UserDTO?>>> GetAllUsers()
        {
            return Ok(await _service.GetAllUsers());
        }

        [HttpGet]
        public async Task<ActionResult<UserDTO?>> GetUser([FromQuery] string userId)
        {
            return Ok(await _service.GetUserInfo(userId));
        }

        [HttpGet("/users/all")]
        public async Task<ActionResult<List<UserDTO>>> GetUsers([FromQuery] IEnumerable<string> userIds)
        {
            return Ok(await _service.GetUsersInfo(userIds));
        }

        [HttpGet("/users/{role}")]
        public async Task<ActionResult<List<UserDTO?>>> GetAllByRole([FromQuery] string role)
        {
            return Ok(await _service.GetAllUsersByRole(role));
        }
    }
}
