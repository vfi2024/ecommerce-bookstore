using EcommerceApi.Application.DTOs;
using EcommerceApi.Application.Interfaces;
using EcommerceApi.Application.Services;
using EcommerceApi.Domain.Entities;
using Moq;

namespace EcommerceApi.Tests;

public class ComandaServiceTests
{
    private readonly Mock<IComandaRepository> _repo = new();
    private readonly ComandaService _service;

    public ComandaServiceTests()
    {
        _service = new ComandaService(_repo.Object);
    }

    private void SeteazaProduse(params Produs[] produse)
    {
        _repo.Setup(r => r.GetProduseByIdsAsync(It.IsAny<List<int>>()))
             .ReturnsAsync(produse.ToList());
        _repo.Setup(r => r.AddAsync(It.IsAny<Comanda>()))
             .ReturnsAsync((Comanda c) => c);
    }

    private static ComandaCreateDto Comanda(params (int produsId, int cantitate)[] linii) => new()
    {
        Linii = linii.Select(l => new LinieComandaCreateDto
        {
            ProdusId = l.produsId,
            Cantitate = l.cantitate
        }).ToList()
    };

    [Fact]
    public async Task CreateAsync_StocInsuficient_ReturneazaEsecSiNuSalveaza()
    {
        // Arrange
        SeteazaProduse(new Produs { Id = 1, Nume = "Atomic Habits", Pret = 50m, Stoc = 2 });

        // Act
        var rezultat = await _service.CreateAsync("user1", Comanda((1, 5)));

        // Assert
        Assert.False(rezultat.Succes);
        Assert.Contains("Stoc insuficient", rezultat.Eroare);
        _repo.Verify(r => r.AddAsync(It.IsAny<Comanda>()), Times.Never);
    }

    [Fact]
    public async Task CreateAsync_ProdusInexistent_ReturneazaEsecSiNuSalveaza()
    {
        // Arrange: repository-ul nu returneaza nimic
        SeteazaProduse();

        // Act
        var rezultat = await _service.CreateAsync("user1", Comanda((99, 1)));

        // Assert
        Assert.False(rezultat.Succes);
        Assert.Contains("99", rezultat.Eroare);
        _repo.Verify(r => r.AddAsync(It.IsAny<Comanda>()), Times.Never);
    }

    [Fact]
    public async Task CreateAsync_ComandaValida_CalculeazaTotalulSiScadeStocul()
    {
        // Arrange
        var carte1 = new Produs { Id = 1, Nume = "Atomic Habits", Pret = 50m, Stoc = 10 };
        var carte2 = new Produs { Id = 2, Nume = "Deep Work", Pret = 30m, Stoc = 5 };
        SeteazaProduse(carte1, carte2);

        // Act
        var rezultat = await _service.CreateAsync("user1", Comanda((1, 2), (2, 1)));

        // Assert
        Assert.True(rezultat.Succes);
        Assert.Equal(130m, rezultat.Comanda!.Total); // 2*50 + 1*30
        Assert.Equal(8, carte1.Stoc);
        Assert.Equal(4, carte2.Stoc);
        _repo.Verify(r => r.AddAsync(It.IsAny<Comanda>()), Times.Once);
    }

    [Fact]
    public async Task CreateAsync_AcelasiProdusDeDouaOri_AduNaCantitatile()
    {
        // Arrange
        var carte = new Produs { Id = 1, Nume = "Atomic Habits", Pret = 50m, Stoc = 10 };
        SeteazaProduse(carte);

        // Act: 2 + 3 = 5 bucati
        var rezultat = await _service.CreateAsync("user1", Comanda((1, 2), (1, 3)));

        // Assert
        Assert.True(rezultat.Succes);
        Assert.Single(rezultat.Comanda!.Linii);
        Assert.Equal(5, rezultat.Comanda.Linii[0].Cantitate);
        Assert.Equal(250m, rezultat.Comanda.Total);
        Assert.Equal(5, carte.Stoc);
    }
}