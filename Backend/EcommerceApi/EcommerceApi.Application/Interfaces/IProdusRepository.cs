using EcommerceApi.Domain.Entities;

namespace EcommerceApi.Application.Interfaces;

public interface IProdusRepository
{
    Task<List<Produs>> GetAllAsync();
    Task<Produs?> GetByIdAsync(int id);
    Task<Produs> AddAsync(Produs produs);
    Task UpdateAsync(Produs produs);
    Task DeleteAsync(Produs produs);
}