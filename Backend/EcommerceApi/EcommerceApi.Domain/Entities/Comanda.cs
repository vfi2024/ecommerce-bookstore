namespace EcommerceApi.Domain.Entities;

public class Comanda
{
    public int Id { get; set; }
    public string UserId { get; set; } = string.Empty;
    public DateTime DataComenzii { get; set; }
    public decimal Total { get; set; }
    public string Status { get; set; } = "Plasata";

    public List<LinieComanda> Linii { get; set; } = new();
}