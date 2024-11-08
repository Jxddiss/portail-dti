using Microsoft.AspNetCore.Identity;
namespace AuthPortal.Data
{
	public class ApplicationUser : IdentityUser {
		public string Avatar { get; set; }
        public string Prénom { get; set; }
        public string Nom { get; set; }
    }
}
