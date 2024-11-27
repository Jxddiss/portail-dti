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
            var classes = await Task.FromResult(new List<ClasseDTO>
            {
                new ClasseDTO
                {
                    Id = "1",
                    Cours = new CoursDTO
                    {
                        Id = "1",
                        Title = "Wallah c'est pas facile",
                        CourseCode = "420-G55-RO"
                    },
                    Professeur = new UserDTO
                    {
                        Id = "1"
                    },
                    Groupe = "1",
                    Students = new List<UserDTO>
                    {
                        new UserDTO { Id = "2" },
                        new UserDTO { Id = "3" }
                    },
                    Annonces = new List<AnnonceDTO>
                    {
                        new AnnonceDTO { Id = "1" }
                    },
                    Remises = new List<RemiseDTO>
                    {
                        new RemiseDTO { Id = "1" }
                    },
                    Documents = new List<FichierDTO>
                    {
                        new FichierDTO { Id = "1" }
                    }
                }
            });

            return Ok(classes);
        }
    }
}