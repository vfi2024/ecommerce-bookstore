namespace EcommerceApi.Application.DTOs
{
    public class ProdusCreateDto
    {
        public string Nume { get; set; } = string.Empty;
        public string Descriere { get; set; } = string.Empty;
        public decimal Pret { get; set; }
        public int Stoc { get; set; }

        public string ImagineUrl { get; set; } = string.Empty;

        public int? CategorieId { get; set; }

        public string Autor { get; set; } = string.Empty;

    }
}
