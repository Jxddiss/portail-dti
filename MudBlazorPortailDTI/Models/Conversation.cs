using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

namespace MudBlazorPortailDTI.Models;

[PrimaryKey(propertyName: "Id")]
public class Conversation
{
    public string Id { get; set; } = Guid.NewGuid().ToString();

    public DTIUser? Utilisateur1 { get; set; }
    
    public DTIUser? Utilisateur2 { get; set; }
    
    public List<Message> Messages { get; set; } = new List<Message>();

    public string? ProjetId { get; set; }

    public List<string>? Membres { get; set; } = new List<string>();

    public bool IsGroupConversation => ProjetId != null;
}