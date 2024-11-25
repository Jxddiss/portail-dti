using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace MudBlazorPortailDTI.Models
{
    [PrimaryKey(propertyName: "Id")]
    public class Projet
    {
        public string Id = Guid.NewGuid().ToString();
        [Required]
        public DTIUser? Admin { get; set; }
        [Required]
        public string? Title { get; set; }
        [Required]
        public string? Description { get; set; }
        [Required]
        public string? Cours { get; set; }
        [Required]
        public string? UrlImage { get; set; }
    }
}
