using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace PortailTutoratAPI.Models
{
    [PrimaryKey(propertyName: "Id")]
    public class User
    {
        public string Id = Guid.NewGuid().ToString();
        [Required]
        public string AuthServerId { get; set; }
    }
}
