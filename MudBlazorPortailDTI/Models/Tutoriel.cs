using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace MudBlazorPortailDTI.Models
{
	[PrimaryKey(propertyName: "Id")]
	public class Tutoriel
	{
		public string Id = Guid.NewGuid().ToString();
		[Required]
		public required string Titre { get; set; }
		[Required]
		public required string Description { get; set; }
		[Required]
		public required DTIUser Auteur { get; set; }
		public string? UrlVideo { get; set; }
		public DateTime DateDePublication { get; set; }
		public int NbVues {  get; set; } = 0;
		public List<Fichier> Ressources { get; set; } = new List<Fichier>();
	}
}
