using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;
using MudBlazorPortailDTI.Models;

namespace MudBlazorPortailDTI.Services
{
    public class CommentaireService
    {
        private readonly ApplicationDbContext _context;

        public CommentaireService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<List<Commentaire>> GetAllCommentairesAsync()
        {
            return await _context.Commentaires.ToListAsync();
        }

        public async Task<List<Commentaire>> GetCommentairesByPublicationIdAsync(int publicationId)
        {
            return await _context.Commentaires.Where(c => c.PublicationEtudiantId == publicationId).ToListAsync();
        }

        public async Task AddCommentaireAsync(Commentaire commentaire)
        {
            commentaire.DatePublication = DateTime.Now;
            _context.Commentaires.Add(commentaire);
            await _context.SaveChangesAsync();
        }
    }
}