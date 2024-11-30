using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ServiceEcole.Models
{
    public class Cours
    {
        [Key]
        public string Id { get; set; }
        public string Title { get; set; }
        public string CourseCode { get; set; }
        public List<Classe> Classes { get; set; }
    }
}