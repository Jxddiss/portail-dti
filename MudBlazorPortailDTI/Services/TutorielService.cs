using Microsoft.AspNetCore.Components.Forms;
using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;
using MudBlazorPortailDTI.Models;
using SharedClasses.SharedServices;
using System.Security.Claims;

namespace MudBlazorPortailDTI.Services
{
	public class TutorielService
	{
		private readonly ApplicationDbContext _context;
		private readonly MinioService _minioService;
		private readonly IHttpContextAccessor _httpContextAccessor;

		public TutorielService(ApplicationDbContext context, MinioService minioService, IHttpContextAccessor httpContextAccessor)
		{
			_context = context;
			_minioService = minioService;
			_httpContextAccessor = httpContextAccessor;
		}

		public async Task<List<Tutoriel>> GetTutorielsAsync()
		{
			return await _context.Tutoriels
                .Include(t => t.Auteur)
				.OrderByDescending(t => t.DateDePublication)
                .ToListAsync();
		}

		public async Task<Tutoriel?> GetTutorielByIdAsync( string id  )
		{
			return await _context.Tutoriels
				.Include(t => t.Auteur)
                .Include(t => t.Ressources)
				.FirstOrDefaultAsync( t => t.Id == id );
		}

        public async Task<Tutoriel> CreateTutorielAsync(Tutoriel tutoriel, IList<byte[]> buffers, IList<string> fileNames)
        {
            var userId = _httpContextAccessor?.HttpContext?.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var dtiUser = await _context.Users.FirstOrDefaultAsync(u => u.AuthServerId == userId);

            if (dtiUser == null)
            {
                throw new Exception("Cant find the user");
            }

            _context.Attach(dtiUser);
            for (int i = 0; i < fileNames.Count; i++)
            {
                var filename = fileNames[i];
                using (var stream = new MemoryStream(buffers[i]))
                {
                    stream.Position = 0;
                    var key = $"{Guid.NewGuid().ToString()}_{filename}";
                    var fichier = await _minioService.UploadFileAsync("dti", key, stream, filename);
                    tutoriel.Ressources.Add(new Fichier
                    {
                        Url = fichier,
                        UserId = dtiUser.Id,
                    });
                }
            }
            tutoriel.Auteur = dtiUser;
            _context.Tutoriels.Add(tutoriel);
            await _context.SaveChangesAsync();
            return tutoriel;
        }


        public async Task<Tutoriel> CreateTutorielAsync(Tutoriel tutoriel)
		{
            var userId = _httpContextAccessor?.HttpContext?.User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            var dtiUser = await _context.Users.FirstOrDefaultAsync(u => u.AuthServerId == userId);

            if (dtiUser == null)
            {
                throw new Exception("Cant find the user");
            }

            _context.Attach(dtiUser);
            tutoriel.Auteur = dtiUser;
            _context.Tutoriels.Add(tutoriel);
            await _context.SaveChangesAsync();
            return tutoriel;
        }
	}
}
