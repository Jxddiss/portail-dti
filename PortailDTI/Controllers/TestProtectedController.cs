using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PortailDTI.Controllers
{
	public class TestProtectedController : Controller
	{
		[Authorize]
		public IActionResult Index()
		{
			return View();
		}
	}
}
