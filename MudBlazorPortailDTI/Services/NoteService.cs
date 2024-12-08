using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Json;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using MudBlazorPortailDTI.Data;
using MudBlazorPortailDTI.Models;
using SharedClasses;

namespace MudBlazorPortailDTI.Services
{
    public class NoteService
    {
        private readonly ApplicationDbContext _context;
        private readonly HttpClient _httpClient;

        public NoteService(ApplicationDbContext context, HttpClient httpClient)
        {
            _context = context;
            _httpClient = httpClient;
        }

        public async Task<List<Note>> GetNotesByClasseIdAsync(string classeId)
        {
            return await _context.Notes.Where(n => n.ClasseId == classeId).ToListAsync();
        }
        public async Task<List<Note>> GetNotesByTitleAsync(string title)
        {
            return await _context.Notes.Where(n => n.Title == title).ToListAsync();
        }
        public async Task<List<Note>> GetNotesByClasseIdAndUserIdAsync(string classeId, string userId)
        {
            return await _context.Notes.Where(n => n.ClasseId == classeId && n.StudentId == userId).ToListAsync();
        }

        public async Task<Note> GetNoteByIdAsync(int id)
        {
            return await _context.Notes.FindAsync(id);
        }

        public async Task AddNoteAsync(Note note)
        {
            _context.Notes.Add(note);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateNoteAsync(Note note)
        {
            _context.Entry(note).State = EntityState.Modified;
            await _context.SaveChangesAsync();
        }

        public async Task DeleteNoteAsync(int id)
        {
            var note = await _context.Notes.FindAsync(id);
            if (note != null)
            {
                _context.Notes.Remove(note);
                await _context.SaveChangesAsync();
            }
        }

        public async Task AddNoteToAllStudentsAsync(Note note)
        {
            var response = await _httpClient.GetAsync($"https://localhost:7295/api/Classes/{note.ClasseId}");
            response.EnsureSuccessStatusCode();
            var classe = await response.Content.ReadFromJsonAsync<ClasseDTO>();

            if (classe?.StudentsAuthId != null)
            {
                foreach (var studentId in classe.StudentsAuthId)
                {
                    var newNote = new Note
                    {
                        Title = note.Title,
                        MaxScore = note.MaxScore,
                        Score = 0,
                        TypeNote = note.TypeNote,
                        ClasseId = note.ClasseId,
                        StudentId = studentId
                    };
                    _context.Notes.Add(newNote);
                }
                await _context.SaveChangesAsync();
            }
        }
        public async Task UpdateMaxScoreByTitleAndClasseIdAsync(string title, string classeId, double newMaxScore)
        {
            var notes = await _context.Notes.Where(n => n.Title == title && n.ClasseId == classeId).ToListAsync();
            foreach (var note in notes)
            {
                note.MaxScore = newMaxScore;
            }
            await _context.SaveChangesAsync();
        }
    }
}