using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;
using MudBlazorPortailDTI.Models;

namespace MudBlazorPortailDTI.Services
{
	public class DTIUserService
	{
		private readonly ApplicationDbContext _context;

		public DTIUserService(ApplicationDbContext context)
		{
			_context = context;
		}

		public async Task<DTIUser> GetOrCreateUserAsync(string authServerId)
		{
			// Check if the user exists
			var user = await _context.Users.FirstOrDefaultAsync(u => u.AuthServerId == authServerId);

			if (user == null)
			{
				// User does not exist, create a new one
				user = new DTIUser
				{
					AuthServerId = authServerId
				};

				_context.Users.Add(user);
				await _context.SaveChangesAsync();
			}

			return user;
		}

		public async Task<DTIUser> GetUserByAuthIdAsync(string? userId)
		{
			return await _context.Users
                .FirstOrDefaultAsync(u => u.AuthServerId == userId);
		}
	}
}
