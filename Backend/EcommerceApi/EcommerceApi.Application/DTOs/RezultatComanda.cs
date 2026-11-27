namespace EcommerceApi.Application.DTOs;

public class RezultatComanda
{
    public ComandaDto? Comanda { get; set; }
    public string? Eroare { get; set; }
    public bool Succes => Comanda is not null;

    public static RezultatComanda Ok(ComandaDto comanda)
    {
        return new RezultatComanda { Comanda = comanda };
    }

    public static RezultatComanda Esec(string eroare)
    {
        return new RezultatComanda { Eroare = eroare };
    }
}