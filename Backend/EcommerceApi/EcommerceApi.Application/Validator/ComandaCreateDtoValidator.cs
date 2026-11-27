using EcommerceApi.Application.DTOs;
using FluentValidation;

namespace EcommerceApi.Application.Validators;

public class ComandaCreateDtoValidator : AbstractValidator<ComandaCreateDto>
{
    public ComandaCreateDtoValidator()
    {
        RuleFor(c => c.Linii).NotEmpty()
            .WithMessage("Comanda trebuie să conțină cel puțin un produs.");

        RuleForEach(c => c.Linii).ChildRules(linie =>
        {
            linie.RuleFor(l => l.ProdusId).GreaterThan(0);
            linie.RuleFor(l => l.Cantitate).GreaterThan(0);
        });
    }
}