using EcommerceApi.Infrastructure.Data;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;

namespace EcommerceApi.Tests;

public class ApiFactory : WebApplicationFactory<Program>
{
    public ApiFactory()
    {
        // cheie doar pentru teste (NU e cheia reală); Program.cs cere Jwt:Key la pornire
        Environment.SetEnvironmentVariable(
            "Jwt__Key", "cheie-doar-pentru-teste-nu-este-secreta-0123456789");

       
        Environment.SetEnvironmentVariable("ApplyMigrationsOnStartup", "false");
        Environment.SetEnvironmentVariable("SeedDemoData", "false");
    }

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.ConfigureServices(services =>
        {
            // scoatem SQL Server și punem baza în memorie
            services.RemoveAll<DbContextOptions<EcommerceDbContext>>();
            services.RemoveAll<IDbContextOptionsConfiguration<EcommerceDbContext>>();
            services.AddDbContext<EcommerceDbContext>(o => o.UseInMemoryDatabase("TestDb"));
        });
    }
}