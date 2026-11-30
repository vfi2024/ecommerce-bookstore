using EcommerceApi.Application.Interfaces;

namespace EcommerceApi.Endpoints;

public static class CategorieEndpoints
{
    public static void MapCategorieEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapGet("/categorii", async (ICategorieService service) =>
            Results.Ok(await service.GetAllAsync()));
    }
}