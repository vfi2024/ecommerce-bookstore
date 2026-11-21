using EcommerceApi.Application.DTOs;
using EcommerceApi.Domain.Entities;

namespace EcommerceApi.Application.Interfaces;

public interface IProdusService
{
    Task<List<Produs>> GetAllAsync();
    Task<Produs?> GetByIdAsync(int id);
    Task<Produs> CreateAsync(ProdusCreateDto dto);
    Task<Produs?> UpdateAsync(int id, ProdusUpdateDto dto);
    Task<bool> DeleteAsync(int id);
}