using EcommerceApi.Application.Interfaces;
using EcommerceApi.Domain.Entities;
using EcommerceApi.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace EcommerceApi.Infrastructure.Repositories;

public class CategorieRepository : ICategorieRepository
{
    private readonly EcommerceDbContext _db;

    public CategorieRepository(EcommerceDbContext db)
    {
        _db = db;
    }

    public async Task<List<Categorie>> GetAllAsync() =>
        await _db.Categorii
            .AsNoTracking()
            .OrderBy(c => c.Nume)
            .ToListAsync();
}