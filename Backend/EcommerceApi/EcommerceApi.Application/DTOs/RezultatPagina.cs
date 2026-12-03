namespace EcommerceApi.Application.DTOs;

public class RezultatPaginat<T>
{
    public List<T> Items { get; set; } = new();
    public int Total { get; set; }
    public int Pagina { get; set; }
    public int DimensiunePagina { get; set; }
}