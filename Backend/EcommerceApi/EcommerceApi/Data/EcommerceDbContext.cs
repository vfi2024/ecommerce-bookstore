using Microsoft.EntityFrameworkCore;
using EcommerceApi.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;


namespace EcommerceApi.Data;


public class EcommerceDbContext : IdentityDbContext<User>
{
    public EcommerceDbContext(DbContextOptions<EcommerceDbContext>
    options) : base(options)
    { }

    public DbSet<Produs> Produse { get; set; }
}

