using Microsoft.AspNetCore.Mvc;
using ServiceEcole.Data;
using ServiceEcole.Models;
using SharedClasses;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace ServiceEcole.Controllers
{
    [Route("api/Classes")]
    [ApiController]
    public class ClasseController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public ClasseController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ClasseDTO>>> GetClasses()
        {
            var classes = await _context.Classes.Include(c => c.Cours).Include(p=>p.Professeur).ToListAsync();
            var classesDTO = new List<ClasseDTO>();
            foreach (var classe in classes)
            {
                var classeDTO = new ClasseDTO
                {
                    Id = classe.Id,
                    Cours = classe.Cours != null ? new CoursDTO
                    {
                        Id = classe.Cours.Id,
                        Title = classe.Cours.Title,
                        CourseCode = classe.Cours.CourseCode
                    } : null,
                    ProfesseurAuthId = classe.Professeur?.AuthServerId,
                    Groupe = classe.Groupe,
                    Session = classe.Session,
                    StudentsAuthId = classe.Students?.Select(s => s.AuthServerId).ToList() ?? new List<string>(),
                    Annonces = classe.Annonces ?? new List<AnnonceDTO>(),
                    Remises = classe.Remises ?? new List<RemiseDTO>(),
                    Documents = classe.Documents ?? new List<FichierDTO>()
                };
                classesDTO.Add(classeDTO);
            }
            return Ok(classesDTO);
        }
        
        [HttpGet("{id}")]
        public async Task<ActionResult<ClasseDTO>> GetClasseByIdAsync(string id)
        {
            var classe = await _context.Classes.Include(c => c.Cours).Include(p=>p.Professeur).FirstOrDefaultAsync(c => c.Id == id);
            if (classe == null)
            {
                return NotFound();
            }
            var classeDTO = new ClasseDTO
            {
                Id = classe.Id,
                Cours = classe.Cours != null ? new CoursDTO
                {
                    Id = classe.Cours.Id,
                    Title = classe.Cours.Title,
                    CourseCode = classe.Cours.CourseCode
                } : null,
                ProfesseurAuthId = classe.Professeur?.AuthServerId,
                Groupe = classe.Groupe,
                Session = classe.Session,
                StudentsAuthId = classe.Students?.Select(s => s.AuthServerId).ToList() ?? new List<string>(),
                Annonces = classe.Annonces ?? new List<AnnonceDTO>(),
                Remises = classe.Remises ?? new List<RemiseDTO>(),
                Documents = classe.Documents ?? new List<FichierDTO>()
            };
            return Ok(classeDTO);
        }
    }
}