using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ServiceEcole.Data;
using ServiceEcole.Models;
using SharedClasses;

namespace ServiceEcole.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CoursController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public CoursController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Cours
        [HttpGet]
        [HttpGet]
        public async Task<ActionResult<IEnumerable<CoursDTO>>> GetCours()
        {
            var cours = await _context.Cours.ToListAsync();
            var coursDTOs = cours.Select(c => new CoursDTO
            {
                Id = c.Id,
                Title = c.Title,
                CourseCode = c.CourseCode
            }).ToList();

            return Ok(coursDTOs);
        }

        // GET: api/Cours/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Cours>> GetCours(string id)
        {
            var cours = await _context.Cours.Include(c => c.Classes).FirstOrDefaultAsync(c => c.Id == id);

            if (cours == null)
            {
                return NotFound();
            }

            return cours;
        }

        // POST: api/Cours
        [HttpPost]
        public async Task<ActionResult<Cours>> PostCours(Cours cours)
        {
            _context.Cours.Add(cours);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetCours", new { id = cours.Id }, cours);
        }

        // PUT: api/Cours/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutCours(string id, Cours cours)
        {
            if (id != cours.Id)
            {
                return BadRequest();
            }

            _context.Entry(cours).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!CoursExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // DELETE: api/Cours/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCours(string id)
        {
            var cours = await _context.Cours.FindAsync(id);
            if (cours == null)
            {
                return NotFound();
            }

            _context.Cours.Remove(cours);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool CoursExists(string id)
        {
            return _context.Cours.Any(e => e.Id == id);
        }
    }
}