using Microsoft.AspNetCore.Identity;
namespace EcommerceApi.Models

{
    public class User:IdentityUser
    {
        public string NumeComplet { get; set; } = string.Empty;
        public DateTime DataInregistrare { get; set; } = DateTime.UtcNow;

    }
}
