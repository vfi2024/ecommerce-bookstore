using System.Security.Claims;
using EcommerceApi.Application.DTOs;
using EcommerceApi.Application.Interfaces;
using FluentValidation;

namespace EcommerceApi.Endpoints;

public static class ComandaEndpoints
{
    public static void MapComandaEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/comenzi").RequireAuthorization();

        group.MapPost("/", async (
            ComandaCreateDto dto,
            IValidator<ComandaCreateDto> validator,
            IComandaService service,
            ClaimsPrincipal user) =>
        {
            var validare = await validator.ValidateAsync(dto);
            if (!validare.IsValid)
                return Results.ValidationProblem(validare.ToDictionary());

            var userId = user.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId is null)
                return Results.Unauthorized();

            var rezultat = await service.CreateAsync(userId, dto);
            if (!rezultat.Succes)
                return Results.Problem(title: rezultat.Eroare, statusCode: StatusCodes.Status409Conflict);

            return Results.Created($"/comenzi/{rezultat.Comanda!.Id}", rezultat.Comanda);
        });
    }
}