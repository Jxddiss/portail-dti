namespace MudBlazorPortailDTI.Models
{
    public class Note
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string TypeNote { get; set; }
        public double Score { get; set; }
        public double MaxScore { get; set; }
        public string ClasseId { get; set; }
        public string? StudentId { get; set; }
        
        public double GetPercentage()
        {
            return Math.Round((Score / MaxScore) * 100, 2);
        }
    }
    

}