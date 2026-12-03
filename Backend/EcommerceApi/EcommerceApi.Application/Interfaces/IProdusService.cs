using EcommerceApi.Application.DTOs;

namespace EcommerceApi.Application.Interfaces;

public interface IProdusService
{
    Task<List<ProdusDto>> GetAllAsync();
    Task<ProdusDto?> GetByIdAsync(int id);
    Task<ProdusDto> CreateAsync(ProdusCreateDto dto);
    Task<ProdusDto?> UpdateAsync(int id, ProdusUpdateDto dto);
    Task<bool> DeleteAsync(int id);

    Task<RezultatPaginat<ProdusDto>> GetPaginatAsync(
    int pagina, int dimensiunePagina, int? categorieId, string? cauta);
}