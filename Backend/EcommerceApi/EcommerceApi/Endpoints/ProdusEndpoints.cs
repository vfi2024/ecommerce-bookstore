using EcommerceApi.Application.DTOs;
using EcommerceApi.Application.Interfaces;
using EcommerceApi.Domain.Entities;
using FluentValidation;

namespace EcommerceApi.Endpoints;

public static class ProdusEndpoints
{
    public static void MapProdusEndpoints(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/produse");



        group.MapGet("/", async (
        IProdusService service,
        int? categorieId,
        string? cauta,
        int pagina = 1,
        int dimensiunePagina = 12) =>
        Results.Ok(await service.GetPaginatAsync(pagina, dimensiunePagina, categorieId, cauta)));


        group.MapGet("/{id}", async (int id, IProdusService service) =>
                await service.GetByIdAsync(id) is ProdusDto produs
                ? Results.Ok(produs)
                : Results.NotFound());

        group.MapPost("/", async (ProdusCreateDto dto, IProdusService service, IValidator<ProdusCreateDto> validator) =>
        {
            var validare = await validator.ValidateAsync(dto);
            if (!validare.IsValid)
                return Results.ValidationProblem(validare.ToDictionary());



            var produs = await service.CreateAsync(dto);
            return Results.Created($"/produse/{produs.Id}", produs);
        }).RequireAuthorization(policy => policy.RequireRole("Admin"));

        group.MapPut("/{id}", async (int id, ProdusUpdateDto dto, IProdusService service, IValidator<ProdusUpdateDto> validator) =>
        {

            var validare = await validator.ValidateAsync(dto);
            if (!validare.IsValid)
                return Results.ValidationProblem(validare.ToDictionary());

            var produs = await service.UpdateAsync(id, dto);
            return produs is null ? Results.NotFound() : Results.Ok(produs);
        }).RequireAuthorization(policy => policy.RequireRole("Admin"));

        group.MapDelete("/{id}", async (int id, IProdusService service) =>
            await service.DeleteAsync(id) ? Results.NoContent() : Results.NotFound())
            .RequireAuthorization(policy => policy.RequireRole("Admin"));
    }
}