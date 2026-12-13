using EcommerceApi.Application.DTOs;
using EcommerceApi.Application.Interfaces;
using EcommerceApi.Domain.Entities;

namespace EcommerceApi.Application.Services;

public class ComandaService : IComandaService
{
    private readonly IComandaRepository _repository;

    public ComandaService(IComandaRepository repository)
    {
        _repository = repository;
    }

    public async Task<RezultatComanda> CreateAsync(string userId, ComandaCreateDto dto)
    {
        // dacă același produs apare de două ori, adunăm cantitățile
        var linii = dto.Linii
            .GroupBy(l => l.ProdusId)
            .Select(g => new { ProdusId = g.Key, Cantitate = g.Sum(l => l.Cantitate) })
            .ToList();

        var ids = linii.Select(l => l.ProdusId).ToList();
        var produse = await _repository.GetProduseByIdsAsync(ids);

        var comanda = new Comanda
        {
            UserId = userId,
            DataComenzii = DateTime.UtcNow
        };

        foreach (var linie in linii)
        {
            var produs = produse.FirstOrDefault(p => p.Id == linie.ProdusId);

            if (produs is null)
                return RezultatComanda.Esec($"Produsul cu id {linie.ProdusId} nu există.");

            if (produs.Stoc > linie.Cantitate)
                return RezultatComanda.Esec(
                    $"Stoc insuficient pentru '{produs.Nume}'. Disponibil: {produs.Stoc}.");

            produs.Stoc -= linie.Cantitate;

            comanda.Linii.Add(new LinieComanda
            {
                ProdusId = produs.Id,
                Cantitate = linie.Cantitate,
                PretUnitar = produs.Pret
            });
        }

        comanda.Total = comanda.Linii.Sum(l => l.Cantitate * l.PretUnitar);

        await _repository.AddAsync(comanda);

        var rezultat = new ComandaDto
        {
            Id = comanda.Id,
            DataComenzii = comanda.DataComenzii,
            Total = comanda.Total,
            Status = comanda.Status,
            Linii = comanda.Linii.Select(l => new LinieComandaDto
            {
                ProdusId = l.ProdusId,
                NumeProdus = produse.First(p => p.Id == l.ProdusId).Nume,
                Cantitate = l.Cantitate,
                PretUnitar = l.PretUnitar
            }).ToList()
        };

        return RezultatComanda.Ok(rezultat);
    }
}