using EcommerceApi.Application.DTOs;
using FluentValidation;

namespace EcommerceApi.Application.Validators;

public class ProdusUpdateDtoValidator : AbstractValidator<ProdusUpdateDto>
{
    public ProdusUpdateDtoValidator()
    {
        RuleFor(x => x.Nume).NotEmpty().MaximumLength(200);
        RuleFor(x => x.Autor).NotEmpty().MaximumLength(150);
        RuleFor(x => x.Descriere).MaximumLength(2000);
        RuleFor(x => x.Pret).GreaterThan(0);
        RuleFor(x => x.Stoc).GreaterThanOrEqualTo(0);
        RuleFor(x => x.ImagineUrl).MaximumLength(500);
        RuleFor(p => p.CategorieId).GreaterThan(0).When(p => p.CategorieId.HasValue);
    }
}