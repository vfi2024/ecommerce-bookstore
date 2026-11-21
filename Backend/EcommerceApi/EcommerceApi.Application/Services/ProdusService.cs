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

    public Task<List<Produs>> GetAllAsync() => _repository.GetAllAsync();

    public Task<Produs?> GetByIdAsync(int id) => _repository.GetByIdAsync(id);

    public async Task<Produs> CreateAsync(ProdusCreateDto dto)
    {
        var produs = new Produs
        {
            Nume = dto.Nume,
            Descriere = dto.Descriere,
            Pret = dto.Pret,
            Stoc = dto.Stoc,
            ImagineUrl = dto.ImagineUrl
        };

        return await _repository.AddAsync(produs);
    }

    public async Task<Produs?> UpdateAsync(int id, ProdusUpdateDto dto)
    {
        var produs = await _repository.GetByIdAsync(id);
        if (produs is null) return null;

        produs.Nume = dto.Nume;
        produs.Descriere = dto.Descriere;
        produs.Pret = dto.Pret;
        produs.Stoc = dto.Stoc;
        produs.ImagineUrl = dto.ImagineUrl;

        await _repository.UpdateAsync(produs);
        return produs;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var produs = await _repository.GetByIdAsync(id);
        if (produs is null) return false;

        await _repository.DeleteAsync(produs);
        return true;
    }
}