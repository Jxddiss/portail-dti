using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace MudBlazorPortailDTI.Models
{
	[PrimaryKey(propertyName: "Id")]
	public class Fichier
	{
		public string Id = Guid.NewGuid().ToString();
		public string? ProjetId { get; set; }
		
		public string? RemiseId { get; set; }
		[Required]
		public string UserId { get; set; }
		[Required]
		public required string Url {  get; set; }
	}
}
