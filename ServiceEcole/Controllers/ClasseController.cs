using Microsoft.AspNetCore.Mvc;
using ServiceEcole.Data;
using SharedClasses;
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
    }

    public class AddStudentRequest
    {
        public string StudentId { get; set; }
    }
}