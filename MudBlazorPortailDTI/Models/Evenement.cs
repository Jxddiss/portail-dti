using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace MudBlazorPortailDTI.Models
{
    [PrimaryKey(propertyName: "Id")]
    public class Evenement
    {
        public string Id = Guid.NewGuid().ToString();
        [Required]
        public DTIUser? Auteur { get; set; }
        [Required]
        public string? Titre { get; set; }
        [Required]
        public string? Description { get; set; }
        [Required]
        public string? UrlImage { get; set; }
        public List<String> Tags { get; set; } = new List<String>();
        [Required]
        public DateTime Date { get; set; } = DateTime.Now;
    }
}

