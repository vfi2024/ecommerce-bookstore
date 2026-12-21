using System.ComponentModel.DataAnnotations.Schema;

namespace EcommerceApi.Domain.Entities;
    public class Produs
    {
        public int Id { get; set; }
        public string Nume { get; set; } = string.Empty;
        public string Descriere { get; set; } = string.Empty;
        
        [Column(TypeName = "decimal(18,2)")]
        public decimal Pret { get; set; }
        public int Stoc { get; set; }
        public DateTime DataCreare { get; set; } = DateTime.UtcNow;

        public string ImagineUrl { get; set; } = string.Empty;

        public int? CategorieId { get; set; }
        public Categorie? Categorie { get; set; }

       public string Autor { get; set; } = string.Empty;



}

