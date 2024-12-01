using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace MudBlazorPortailDTI.Models
{
    [PrimaryKey(propertyName: "Id")]
    public class Tache
    {
        public string Id = Guid.NewGuid().ToString();
        [Required]
        public string? ProjetId { get; set; }
        [Required]
        public string? Titre { get; set; }
        [Required]
        public string? Description { get; set; }
        [Required]
        public DateTime? DateFin { get; set; }
        [Required]
        public string? AuteurId { get; set; }
        
        public String Etat { get; set; } = "En cours";
    }
}

