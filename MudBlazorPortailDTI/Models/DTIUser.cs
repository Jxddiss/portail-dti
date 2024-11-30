using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace MudBlazorPortailDTI.Models
{
	[PrimaryKey(propertyName: "Id")]
	public class DTIUser
	{
		public string Id  = Guid.NewGuid().ToString();
		[Required]
		public string AuthServerId { get; set; }
	}
}

