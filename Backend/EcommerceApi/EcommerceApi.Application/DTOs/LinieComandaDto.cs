namespace EcommerceApi.Application.DTOs;

public class LinieComandaDto
{
    public int ProdusId { get; set; }
    public string NumeProdus { get; set; } = string.Empty;
    public int Cantitate { get; set; }
    public decimal PretUnitar { get; set; }
}