namespace EcommerceApi.Application.DTOs;

public class ComandaCreateDto
{
    public List<LinieComandaCreateDto> Linii { get; set; } = new();
}