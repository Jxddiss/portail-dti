using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace PortailTutoratAPI.Models
{
    [PrimaryKey(propertyName: "Id")]
    public class User
    {
        public string Id { get; set; }
    }
}
