using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;
using MudBlazorPortailDTI.Models;

namespace MudBlazorPortailDTI.Services
{
    public class PublicationEtudiantService
    {
        private readonly ApplicationDbContext _context;

        public PublicationEtudiantService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<List<PublicationEtudiant>> GetAllPublicationsAsync()
        {
            return await _context.PublicationsEtudiants.Include(p => p.Commentaires).ToListAsync();
        }

        public async Task<PublicationEtudiant> GetPublicationByIdAsync(int id)
        {
            return await _context.PublicationsEtudiants.Include(p => p.Commentaires)
                .FirstOrDefaultAsync(p => p.Id == id);
        }

        public async Task CreatePublicationAsync(PublicationEtudiant publication)
        {
            publication.DatePublication = DateTime.Now;
            _context.PublicationsEtudiants.Add(publication);
            await _context.SaveChangesAsync();
        }

        public async Task AddCommentaireAsync(int publicationId, Commentaire commentaire)
        {
            var publication = await _context.PublicationsEtudiants.Include(p => p.Commentaires)
                .FirstOrDefaultAsync(p => p.Id == publicationId);
            if (publication != null)
            {
                commentaire.DatePublication = DateTime.Now;
                publication.Commentaires.Add(commentaire);
                await _context.SaveChangesAsync();
            }
        }
    }
}