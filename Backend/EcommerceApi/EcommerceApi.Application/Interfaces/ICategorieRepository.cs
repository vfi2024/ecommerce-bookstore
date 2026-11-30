using EcommerceApi.Domain.Entities;

namespace EcommerceApi.Application.Interfaces;

public interface ICategorieRepository
{
    Task<List<Categorie>> GetAllAsync();
}