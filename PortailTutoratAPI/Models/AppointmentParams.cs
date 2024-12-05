namespace PortailTutoratAPI.Models
{
    public class AppointmentFilterParams
    {
        public DateTimeOffset? StartDate { get; set; }
        public DateTimeOffset? EndDate { get; set; }
        public AppointmentStatus? Status { get; set; }
        public Boolean AsTutor { get; set; } = false;
    }

    public class AppointmentPatchParams
    {
        public string? Subject { get; set; }
        public string? Description { get; set; }
        public DateTimeOffset? Datetime { get; set; }
        public int? Duration { get; set; }
        public AppointmentStatus? Status { get; set; }
    }
}
