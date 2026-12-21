using EcommerceApi.Application.DTOs;
using EcommerceApi.Application.Interfaces;
using EcommerceApi.Domain.Entities;

namespace EcommerceApi.Application.Services;

public class ProdusService : IProdusService
{
    private readonly IProdusRepository _repository;

    public ProdusService(IProdusRepository repository)
    {
        _repository = repository;
    }

    public async Task<List<ProdusDto>> GetAllAsync()
    {
        var produse = await _repository.GetAllAsync();
        return produse.Select(ToDto).ToList();
    }

    public async Task<ProdusDto?> GetByIdAsync(int id)
    {
        var produs = await _repository.GetByIdAsync(id);
        return produs is null ? null : ToDto(produs);
    }

    public async Task<ProdusDto> CreateAsync(ProdusCreateDto dto)
    {
        var produs = new Produs
        {
            Nume = dto.Nume,
            Autor = dto.Autor,
            Descriere = dto.Descriere,
            Pret = dto.Pret,
            Stoc = dto.Stoc,
            ImagineUrl = dto.ImagineUrl,
            CategorieId = dto.CategorieId
        };

        await _repository.AddAsync(produs);

        // recitim produsul, ca să vină cu categoria încărcată
        var salvat = await _repository.GetByIdAsync(produs.Id);
        return ToDto(salvat!);
    }

    public async Task<ProdusDto?> UpdateAsync(int id, ProdusUpdateDto dto)
    {
        var produs = await _repository.GetByIdAsync(id);
        if (produs is null) return null;

        produs.Nume = dto.Nume;
        produs.Autor = dto.Autor;
        produs.Descriere = dto.Descriere;
        produs.Pret = dto.Pret;
        produs.Stoc = dto.Stoc;
        produs.ImagineUrl = dto.ImagineUrl;
        produs.CategorieId = dto.CategorieId;

        await _repository.UpdateAsync(produs);

        var actualizat = await _repository.GetByIdAsync(id);
        return ToDto(actualizat!);
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var produs = await _repository.GetByIdAsync(id);
        if (produs is null) return false;

        await _repository.DeleteAsync(produs);
        return true;
    }

    private static ProdusDto ToDto(Produs p) => new()
    {
        Id = p.Id,
        Nume = p.Nume,
        Descriere = p.Descriere,
        Autor = p.Autor,
        Pret = p.Pret,
        Stoc = p.Stoc,
        DataCreare = p.DataCreare,
        ImagineUrl = p.ImagineUrl,
        CategorieId = p.CategorieId,
        CategorieNume = p.Categorie?.Nume
    };



    public async Task<RezultatPaginat<ProdusDto>> GetPaginatAsync(
    int pagina, int dimensiunePagina, int? categorieId, string? cauta)
    {
        pagina = Math.Max(pagina, 1);
        dimensiunePagina = Math.Clamp(dimensiunePagina, 1, 50);

        var (items, total) = await _repository.GetPaginatAsync(
            pagina, dimensiunePagina, categorieId, cauta);

        return new RezultatPaginat<ProdusDto>
        {
            Items = items.Select(ToDto).ToList(),
            Total = total,
            Pagina = pagina,
            DimensiunePagina = dimensiunePagina
        };
    }

}