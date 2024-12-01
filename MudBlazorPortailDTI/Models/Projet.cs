using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using SharedClasses;

namespace MudBlazorPortailDTI.Models
{
    [PrimaryKey(propertyName: "Id")]
    public class Projet
    {
        public string Id = Guid.NewGuid().ToString();
        [Required]
        public string AdminId { get; set; }
        [Required]
        public string? Title { get; set; }
        [Required]
        public string? Description { get; set; }
        [Required]
        public string ClasseId { get; set; }
        [Required]
        public string? UrlImage { get; set; }
        public DateTime? StartDate { get; set; }
        public List<string> MembresId { get; set; } = new List<string>();
        public List<Tache> Taches { get; set; } = new List<Tache>();
        public List<Fichier> Fichiers { get; set; } = new List<Fichier>();
    }
}