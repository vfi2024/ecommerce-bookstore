using EcommerceApi.Application.Interfaces;
using EcommerceApi.Domain.Entities;
using EcommerceApi.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace EcommerceApi.Infrastructure.Repositories;

public class ProdusRepository : IProdusRepository
{
    private readonly EcommerceDbContext _db;

    public ProdusRepository(EcommerceDbContext db)
    {
        _db = db;
    }
    public async Task<List<Produs>> GetAllAsync() =>
    await _db.Produse
        .Include(p => p.Categorie)
        .AsNoTracking()
        .ToListAsync();

    public async Task<Produs?> GetByIdAsync(int id) =>
        await _db.Produse
            .Include(p => p.Categorie)
            .FirstOrDefaultAsync(p => p.Id == id);

    public async Task<Produs> AddAsync(Produs produs)
    {
        _db.Produse.Add(produs);
        await _db.SaveChangesAsync();
        return produs;
    }

    public async Task UpdateAsync(Produs produs)
    {
        _db.Produse.Update(produs);
        await _db.SaveChangesAsync();
    }

    public async Task DeleteAsync(Produs produs)
    {
        _db.Produse.Remove(produs);
        await _db.SaveChangesAsync();
    }
}