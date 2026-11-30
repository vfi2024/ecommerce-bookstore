using EcommerceApi.Application.DTOs;

namespace EcommerceApi.Application.Interfaces;

public interface ICategorieService
{
    Task<List<CategorieDto>> GetAllAsync();
}