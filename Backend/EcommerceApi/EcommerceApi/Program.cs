


using EcommerceApi.Application.DTOs;

using EcommerceApi.Domain.Entities;
using EcommerceApi.Infrastructure.Data;
using EcommerceApi.Infrastructure.Identity;
using EcommerceApi.Infrastructure.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Scalar.AspNetCore;
using System.Text;


var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();


builder.Services.AddDbContext<EcommerceDbContext>(options =>
    options.UseSqlServer(
        builder.Configuration.GetConnectionString("DefaultConnection"),
        b => b.MigrationsAssembly("EcommerceApi.Infrastructure")));


builder.Services.AddScoped<TokenService>();


builder.Services.AddIdentity<User, IdentityRole>(options =>
{
    options.Password.RequiredLength = 8;
    options.Password.RequireUppercase = true;
    options.Password.RequireDigit = true;
    options.Password.RequireNonAlphanumeric = true;
})
.AddEntityFrameworkStores<EcommerceDbContext>()
.AddDefaultTokenProviders();



// NOU - configurăm autentificarea prin JWT
builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]!))
    };
});

builder.Services.AddAuthorization();


builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyMethod().AllowAnyHeader();
    });
});


var app = builder.Build();

app.UseCors("AllowReactApp");

// Creăm rolurile implicite, dacă nu există deja
using (var scope = app.Services.CreateScope())
{
    var roleManager = scope.ServiceProvider.GetRequiredService<RoleManager<IdentityRole>>();

    string[] roluri = { "Admin", "Client" };

    foreach (var rol in roluri)
    {
        if (!await roleManager.RoleExistsAsync(rol))
        {
            await roleManager.CreateAsync(new IdentityRole(rol));
        }
    }
}



// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.MapScalarApiReference();
}

app.UseHttpsRedirection();

app.UseAuthentication();
app.UseAuthorization();


app.MapGet("/", () => "Ecommerce API is running!");


//get
app.MapGet("/produse", async (EcommerceDbContext db) =>
    await db.Produse.ToListAsync());



//get id
app.MapGet("/produse/{id}", async (int id, EcommerceDbContext db) =>
  await db.Produse.FindAsync(id) is Produs produs
        ? Results.Ok(produs)
        : Results.NotFound());


//post
app.MapPost("/produse", async (ProdusCreateDto dto, EcommerceDbContext db) =>
{
    var produs = new Produs
    {
        Nume = dto.Nume,
        Descriere = dto.Descriere,
        Pret = dto.Pret,
        Stoc = dto.Stoc,
        ImagineUrl = dto.ImagineUrl
    };

    db.Produse.Add(produs);
    await db.SaveChangesAsync();
    return Results.Created($"/produse/{produs.Id}", produs);
}).RequireAuthorization(policy => policy.RequireRole("Admin")); 



//put
app.MapPut("/produse/{id}", async (int id, ProdusUpdateDto dto, EcommerceDbContext db) =>
{
    var produs = await db.Produse.FindAsync(id);
    if (produs is null) return Results.NotFound();

    produs.Nume = dto.Nume;
    produs.Descriere = dto.Descriere;
    produs.Pret = dto.Pret;
    produs.Stoc = dto.Stoc;
    produs.ImagineUrl = dto.ImagineUrl;

    await db.SaveChangesAsync();
    return Results.Ok(produs);
}).RequireAuthorization(policy => policy.RequireRole("Admin")); 





//delete
app.MapDelete("/produse/{id}", async (int id, EcommerceDbContext db) =>
{
    var produs = await db.Produse.FindAsync(id);
    if (produs is null) return Results.NotFound();

    db.Produse.Remove(produs);
    await db.SaveChangesAsync();
    return Results.NoContent();
}).RequireAuthorization(policy => policy.RequireRole("Admin")); 



//endpoint pentru înregistrare
app.MapPost("/auth/register", async (RegisterDto dto, UserManager<User> userManager) =>
{
    var user = new User
    {
        UserName = dto.Email,
        Email = dto.Email,
        NumeComplet = dto.NumeComplet
    };

    var rezultat = await userManager.CreateAsync(user, dto.Parola);

    if (!rezultat.Succeeded)
    {
        return Results.BadRequest(rezultat.Errors);
    }

    await userManager.AddToRoleAsync(user, "Client"); // NOU

    return Results.Ok(new { mesaj = "Utilizator înregistrat cu succes" });
});

//endpoint pentru autentificare
app.MapPost("/auth/login", async (LoginDto dto, UserManager<User> userManager, TokenService tokenService) =>
{
    var user = await userManager.FindByEmailAsync(dto.Email);
    if (user is null) return Results.Unauthorized();

    var parolaCorecta =
           await userManager.CheckPasswordAsync(user, dto.Parola);

    if (!parolaCorecta) return Results.Unauthorized();

    var roluri = await userManager.GetRolesAsync(user);
    var token = tokenService.GenerateToken(user, roluri);

    return Results.Ok(new { token });
});



app.Run();