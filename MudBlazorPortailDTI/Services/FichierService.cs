using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;
using MudBlazorPortailDTI.Models;

namespace MudBlazorPortailDTI.Services;

public class FichierService
{
    private readonly ApplicationDbContext _context;
    private readonly ProjetService _projetService;

    public FichierService(ApplicationDbContext context, ProjetService projetService)
    {
        _context = context;
        _projetService = projetService;
    }

    public async Task<List<Fichier>> GetFichiersAsync()
    {
        return await _context.Fichiers.ToListAsync();
    }

    public async Task<Fichier> GetFichierByIdAsync(string id)
    {
        return (await _context.Fichiers.FirstOrDefaultAsync(f => f.Id == id))!;
    }

    public async Task<List<Fichier>> GetFichiersByUserAsync(string userId)
    {
        return await _context.Fichiers.Where(f => f.UserId == userId).ToListAsync();
    }

    public async Task<List<Fichier>> GetFichiersByUserAndProjetAsync(string userId, string projetId)
    {
        return await _context.Fichiers.Where(f => f.UserId == userId && f.ProjetId == projetId).ToListAsync();
    }

    public async Task<Fichier> CreateFichierAsync(Fichier fichier)
    {
        _context.Fichiers.Add(fichier);
        await _context.SaveChangesAsync();

        var projet = await _projetService.GetProjetByIdAsync(fichier.ProjetId);
        if (projet != null)
        {
            projet.Fichiers.Add(fichier);
            await _context.SaveChangesAsync();
        }

        return fichier;
    }

    public async Task DeleteFichierAsync(string id)
    {
        var fichier = await GetFichierByIdAsync(id);
        if (fichier != null)
        {
            var projet = await _projetService.GetProjetByIdAsync(fichier.ProjetId);
            if (projet != null)
            {
                projet.Fichiers.Remove(fichier);
                await _context.SaveChangesAsync();
            }

            _context.Fichiers.Remove(fichier);
            await _context.SaveChangesAsync();
        }
    }
}