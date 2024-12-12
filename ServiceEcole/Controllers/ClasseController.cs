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

        [HttpGet("student/{id}")]
        public async Task<ActionResult<IEnumerable<ClasseDTO>>> GetClassesByStudentId(string id)
        {
            var classes =  _context.Classes
                .Include(p => p.Professeur)
                .Include(c => c.Cours)
                .AsEnumerable()
                .Where(c => c.StudentIds.Contains(id) || c.Professeur.Id == id);

            var listdtos = new List<ClasseDTO>();
            
            if (classes == null)
            {
                return Ok(listdtos);
            }

            foreach(var classe in classes) {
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
                listdtos.Add(classeDTO);
            }
            
            return Ok(listdtos);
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
        public async Task<ActionResult<ClasseDTO>> PostClasse([FromBody] ClasseDTO classeDto)
        {
            Console.WriteLine($"classedto : {classeDto}");

            var prof = await _context.Users.FirstOrDefaultAsync(p => p.AuthServerId == classeDto.ProfesseurAuthId);

            if (prof == null) {
                prof = new User
                {
                    AuthServerId = classeDto.ProfesseurAuthId
                };
                _context.Users.Add(prof);
                _context.SaveChanges();
            }

            var cours = await _context.Cours.FirstOrDefaultAsync(c => c.Id == classeDto.CoursId);
            if (cours == null) { 
                
                return BadRequest(ModelState);
            }

            _context.Attach(prof);
            _context.Attach(cours);

            var classe = new Classe
            {
                Id = Guid.NewGuid().ToString(),
                CoursId = cours.Id,
                Cours = cours,
                Professeur = prof,
                Groupe = "3",
                Session = "Automne 2024",
            };

            _context.Classes.Add(classe);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetClasseByIdAsync", new { id = classe.Id }, classe);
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