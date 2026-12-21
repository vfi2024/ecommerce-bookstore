namespace EcommerceApi.Domain.Entities;

public class Categorie
{
    public int Id { get; set; }
    public string Nume { get; set; } = string.Empty;
    public List<Produs> Produse { get; set; } = new();

    
}