namespace EcommerceApi.Domain.Entities;

public class LinieComanda
{
    public int Id { get; set; }
    public int ComandaId { get; set; }
    public Comanda? Comanda { get; set; }

    public int ProdusId { get; set; }
    public Produs? Produs { get; set; }

    public int Cantitate { get; set; }
    public decimal PretUnitar { get; set; }
}