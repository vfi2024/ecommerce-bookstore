using EcommerceApi.Application.DTOs;
using EcommerceApi.Infrastructure.Identity;
using EcommerceApi.Infrastructure.Services;
using Microsoft.AspNetCore.Identity;

namespace EcommerceApi.Endpoints;

public static class AuthEndpoints
{
    public static void MapAuthEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/auth");

        group.MapPost("/register", async (RegisterDto dto, UserManager<User> userManager) =>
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

            await userManager.AddToRoleAsync(user, "Client");

            return Results.Ok(new { mesaj = "Utilizator înregistrat cu succes" });
        }).RequireRateLimiting("auth"); 

        group.MapPost("/login", async (LoginDto dto, UserManager<User> userManager, TokenService tokenService) =>
        {
            
                  
                     
    

            var user = await userManager.FindByEmailAsync(dto.Email);
            if (user is null) return Results.Unauthorized();

            if (await userManager.IsLockedOutAsync(user))
                return Results.Problem(
                    title: "Contul este blocat temporar. Încearcă din nou mai târziu.",
                    statusCode: StatusCodes.Status423Locked);

            var parolaCorecta = await userManager.CheckPasswordAsync(user, dto.Parola);
            if (!parolaCorecta)
            {
                await userManager.AccessFailedAsync(user);
                return Results.Unauthorized();
            }

            await userManager.ResetAccessFailedCountAsync(user);

            var roluri = await userManager.GetRolesAsync(user);




            var token = tokenService.GenerateToken(user, roluri);

            return Results.Ok(new { token });
        }).RequireRateLimiting("auth");
    }
}