using SharedClasses.Enum;

namespace SharedClasses;

public class RemiseDTO
{
    public string Id { get; set; }
    public RemiseType Type { get; set; }
    public DateTime DateStart { get; set; }
    public DateTime DateEnd { get; set; }
    public List<FichierDTO> FichiersRemis { get; set; }
    
}