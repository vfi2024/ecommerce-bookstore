namespace EcommerceApi.Application.DTOs;

public class ComandaDto
{
    public int Id { get; set; }
    public DateTime DataComenzii { get; set; }
    public decimal Total { get; set; }
    public string Status { get; set; } = string.Empty;
    public List<LinieComandaDto> Linii { get; set; } = new();
}