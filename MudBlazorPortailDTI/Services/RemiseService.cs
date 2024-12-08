using MudBlazorPortailDTI.Models;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;

namespace MudBlazorPortailDTI.Services
{
    public class RemiseService
    {
        private readonly ApplicationDbContext _context;

        public RemiseService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<List<Remise>> GetAllRemisesAsync()
        {
            return await _context.Remises.ToListAsync();
        }

        public async Task CreateRemiseAsync(Remise remise)
        {
            _context.Remises.Add(remise);
            await _context.SaveChangesAsync();
        }

        public async Task<List<Remise>> GetRemisesByClasseIdAsync(string id)
        {
            return await _context.Remises.Where(r => r.ClasseId == id).ToListAsync();
        }
        public async Task<Remise> GetRemiseByIdAsync(string id)
        {
            return await _context.Remises.Include(r => r.Fichiers).FirstOrDefaultAsync(r => r.Id == id);
        }
        public async Task DeleteRemiseAsync(string id)
        {
            var remise = await _context.Remises.Include(r => r.Fichiers).FirstOrDefaultAsync(r => r.Id == id);
            if (remise != null)
            {
                _context.Fichiers.RemoveRange(remise.Fichiers);
                _context.Remises.Remove(remise);
                await _context.SaveChangesAsync();
            }
        }
    }
}