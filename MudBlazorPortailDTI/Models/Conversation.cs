using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace MudBlazorPortailDTI.Models;

[PrimaryKey(propertyName: "Id")]
public class Conversation
{
    public string Id { get; set; } = Guid.NewGuid().ToString();
    
    [Required]
    public DTIUser? Utilisateur1 { get; set; }
    
    [Required]
    public DTIUser? Utilisateur2 { get; set; }
    
    public List<Message> Messages { get; set; } = new List<Message>();
}