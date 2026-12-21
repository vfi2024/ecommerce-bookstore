namespace EcommerceApi.Application.DTOs;

public class ProdusDto
{
    public int Id { get; set; }
    public string Nume { get; set; } = string.Empty;

    public string Autor { get; set; } = string.Empty;

    public string Descriere { get; set; } = string.Empty;
    public decimal Pret { get; set; }
    public int Stoc { get; set; }
    public DateTime DataCreare { get; set; }
    public string ImagineUrl { get; set; } = string.Empty;
    public int? CategorieId { get; set; }
    public string? CategorieNume { get; set; }
}