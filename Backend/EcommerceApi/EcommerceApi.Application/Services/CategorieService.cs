using EcommerceApi.Application.DTOs;
using EcommerceApi.Application.Interfaces;

namespace EcommerceApi.Application.Services;

public class CategorieService : ICategorieService
{
    private readonly ICategorieRepository _repository;

    public CategorieService(ICategorieRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<CategorieDto>> GetAllAsync()
    {
        var categorii = await _repository.GetAllAsync();
        return categorii
            .Select(c => new CategorieDto { Id = c.Id, Nume = c.Nume })
            .ToList();
    }
}