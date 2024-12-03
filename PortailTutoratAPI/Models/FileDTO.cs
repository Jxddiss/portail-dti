using SharedClasses;
using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace PortailTutoratAPI.Models
{
    [Table("Files")]
    public class FileDTO
    {
        [Key, DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public string Id { get; set; }
        public string Name { get; set; }
        public string Src { get; set; }
        public DateTimeOffset Date { get; set; }
    }
}