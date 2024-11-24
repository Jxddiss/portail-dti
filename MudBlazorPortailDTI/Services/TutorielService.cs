using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;
using MudBlazorPortailDTI.Models;

namespace MudBlazorPortailDTI.Services
{
	public class TutorielService
	{
		private readonly ApplicationDbContext _context;

		public TutorielService(ApplicationDbContext context)
		{
			_context = context;
		}

		public async Task<List<Tutoriel>> GetTutorielsAsync()
		{
			return await _context.Tutoriels
				.ToListAsync();
		}

		public async Task<Tutoriel> CreateTutorielAsync(Tutoriel tutoriel)
		{
			_context.Tutoriels.Add(tutoriel); 
			await _context.SaveChangesAsync(); 
			return tutoriel;                  
		}
	}
}
