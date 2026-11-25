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
    public DbSet<Comanda> Comenzi { get; set; }
    public DbSet<LinieComanda> LiniiComanda { get; set; }



    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<Comanda>().Property(c => c.Total).HasPrecision(18, 2);
        builder.Entity<LinieComanda>().Property(l => l.PretUnitar).
                                       HasPrecision(18, 2);
    }


}

