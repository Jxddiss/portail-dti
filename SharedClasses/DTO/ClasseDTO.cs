namespace SharedClasses
{
    public class ClasseDTO
    {
        public string Id { get; set; }
        public CoursDTO Cours { get; set; }
        public UserDTO Professeur { get; set; }
        public string Groupe { get; set; }
        public List<UserDTO> Students { get; set; }
        public List<AnnonceDTO> Annonces { get; set; }
        public List<RemiseDTO> Remises { get; set; }
        public List<FichierDTO> Documents { get; set; }
    }
}