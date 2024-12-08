namespace SharedClasses
{
    public class ClasseDTO
    {
        public string Id { get; set; }
        public CoursDTO Cours { get; set; }
        public string ProfesseurAuthId { get; set; }
        public UserDTO? Professeur { get; set; }
        public string Groupe { get; set; }
        public string? Session { get; set; }
        public List<string> StudentsAuthId { get; set; }
        public List<UserDTO>? Students { get; set; }
        public List<AnnonceDTO> Annonces { get; set; }
        public List<RemiseDTO> Remises { get; set; }
        public List<FichierDTO> Documents { get; set; }
    }
}