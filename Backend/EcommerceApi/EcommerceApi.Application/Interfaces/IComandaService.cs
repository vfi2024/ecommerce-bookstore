using EcommerceApi.Application.DTOs;

namespace EcommerceApi.Application.Interfaces;

public interface IComandaService
{
    Task<RezultatComanda> CreateAsync(string userId, ComandaCreateDto dto);
}