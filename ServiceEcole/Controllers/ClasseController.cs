using Microsoft.AspNetCore.Mvc;
using ServiceEcole.Data;
using SharedClasses;
using Microsoft.EntityFrameworkCore;
using ServiceEcole.Models;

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
            var classes = await _context.Classes.Include(c => c.Cours).Include(p => p.Professeur).ToListAsync();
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
                    StudentsAuthId = classe.StudentIds ?? new List<string>(),
                    Remises = classe.RemiseIds ?? new List<string>(),
                };
                classesDTO.Add(classeDTO);
            }
            return Ok(classesDTO);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ClasseDTO>> GetClasseByIdAsync(string id)
        {
            var classe = await _context.Classes.Include(c => c.Cours).Include(p => p.Professeur).FirstOrDefaultAsync(c => c.Id == id);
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
                StudentsAuthId = classe.StudentIds ?? new List<string>(),
                Remises = classe.RemiseIds ?? new List<string>(),
            };
            return Ok(classeDTO);
        }

        [HttpPost("{id}/AddStudent")]
        public async Task<IActionResult> AddStudentToClasse(string id, [FromBody] AddStudentRequest request)
        {
            var classe = await _context.Classes.FirstOrDefaultAsync(c => c.Id == id);
            if (classe == null)
            {
                return NotFound();
            }
            classe.StudentIds.Add(request.StudentId);
            await _context.SaveChangesAsync();
            return Ok();
        }
        
        [HttpPost]
        public async Task<ActionResult<ClasseDTO>> PostClasse(Classe classe)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var newClasse = new Classe
            {
                Id = classe.Id,
                CoursId = classe.CoursId,
                Professeur = classe.Professeur,
                Groupe = classe.Groupe,
                Session = classe.Session,
                StudentIds = classe.StudentIds,
                RemiseIds = classe.RemiseIds
            };

            _context.Classes.Add(classe);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetClasseByIdAsync", new { id = classe.Id }, newClasse);
        }
        
        //delte classe by id
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteClasse(string id)
        {
            var classe = await _context.Classes.FindAsync(id);
            if (classe == null)
            {
                return NotFound();
            }

            _context.Classes.Remove(classe);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }

    public class AddStudentRequest
    {
        public string StudentId { get; set; }
    }
}