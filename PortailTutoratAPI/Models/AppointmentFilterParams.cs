namespace PortailTutoratAPI.Models
{
    public class AppointmentFilterParams
    {
        public DateTimeOffset? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public AppointmentStatus? Status { get; set; }
        public Boolean AsTutor { get; set; } = false;
    }
}
