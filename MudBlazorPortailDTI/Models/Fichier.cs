using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace MudBlazorPortailDTI.Models
{
	[PrimaryKey(propertyName: "Id")]
	public class Fichier
	{
		public string Id = Guid.NewGuid().ToString();
		[Required]
		public required string Url {  get; set; }
	}
}
