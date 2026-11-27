using EcommerceApi.Application.Interfaces;
using EcommerceApi.Domain.Entities;
using EcommerceApi.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace EcommerceApi.Infrastructure.Repositories;

public class ComandaRepository : IComandaRepository
{
    private readonly EcommerceDbContext _context;

    public ComandaRepository(EcommerceDbContext context)
    {
        _context = context;
    }

    public async Task<List<Produs>> GetProduseByIdsAsync(List<int> ids)
    {
        return await _context.Produse
            .Where(p => ids.Contains(p.Id))
            .ToListAsync();
    }

    public async Task<Comanda> AddAsync(Comanda comanda)
    {
        _context.Comenzi.Add(comanda);
        await _context.SaveChangesAsync();
        return comanda;
    }
}