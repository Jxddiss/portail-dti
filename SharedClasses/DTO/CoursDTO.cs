namespace SharedClasses
{
    public class CoursDTO
    {
        public string Id { get; set; }
        public string Title { get; set; }
        public string CourseCode { get; set; }
        public List<ClasseDTO> Classes { get; set; } = new();
    }
}