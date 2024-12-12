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
        public List<string> StudentsAuthId { get; set; } = new List<string>();
        public List<UserDTO>? Students { get; set; } = new List<UserDTO>();
        public List<AnnonceDTO> Annonces { get; set; } = new List<AnnonceDTO>();
        public List<string> Remises { get; set; } = new List<string>();
        public List<FichierDTO> Documents { get; set; } = new List<FichierDTO>();
        public string CoursId { get; set; }

        public ClasseDTO() { }

        public ClasseDTO( CoursDTO coursDTO, string currentUserId, string group, string session,string selectedCourseId)
        {
            Id = Guid.NewGuid().ToString();
            Cours = coursDTO;
            ProfesseurAuthId = currentUserId;
            Groupe = group;
            Session = session;
            CoursId = selectedCourseId;
        }
    }
}