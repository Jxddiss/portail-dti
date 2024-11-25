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
		public async Task<List<DTIUser>> GetAllUsersAsync()
		{
			return await _context.Users.ToListAsync();
		}
		public async Task<DTIUser> GetOrCreateUserAsync(string authServerId)
		{
			var user = await _context.Users.FirstOrDefaultAsync(u => u.AuthServerId == authServerId);

			if (user == null)
			{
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
