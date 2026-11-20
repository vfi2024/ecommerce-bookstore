using Microsoft.EntityFrameworkCore;

using Microsoft.AspNetCore.Identity.EntityFrameworkCore;

using EcommerceApi.Domain.Entities;
using EcommerceApi.Infrastructure.Identity;



namespace EcommerceApi.Infrastructure.Data;


public class EcommerceDbContext : IdentityDbContext<User>
{
    public EcommerceDbContext(DbContextOptions<EcommerceDbContext>
    options) : base(options)
    { }

    public DbSet<Produs> Produse { get; set; }
}

