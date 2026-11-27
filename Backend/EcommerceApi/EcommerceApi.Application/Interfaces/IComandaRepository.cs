using EcommerceApi.Domain.Entities;

namespace EcommerceApi.Application.Interfaces;

public interface IComandaRepository
{
    Task<List<Produs>> GetProduseByIdsAsync(List<int> ids);
    Task<Comanda> AddAsync(Comanda comanda);
}

