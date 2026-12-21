using EcommerceApi.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace EcommerceApi.Infrastructure.Data;

public static class DatabaseSeeder
{
    private record CarteSeed(
        string Titlu, string Autor, string Categorie, decimal Pret, int Stoc,
        string Descriere, string Imagine);

    // Date demo: titluri, autori si descrieri fictive.
    private static readonly CarteSeed[] Carti =
    [
        new("Ora de aur", "Andrei Mocanu", "Productivitate", 49.90m, 25,
            "Cum îți protejezi prima oră de lucru ca să faci munca importantă înainte să înceapă zgomotul zilei. Metode simple, exemple din viața reală și un plan de două săptămâni.",
            "/coperti/ora-de-aur.webp"),
        new("Mai puțin, dar mai bine", "Ioana Vasilescu", "Productivitate", 44.00m, 30,
            "Un ghid despre alegerea câtorva priorități reale în loc de liste interminabile. Înveți să renunți fără vinovăție și să termini ce contează.",
            "/coperti/mai-putin-dar-mai-bine.webp"),
        new("Planul de o pagină", "Radu Stănescu", "Productivitate", 39.90m, 3,
            "Un sistem de planificare care încape pe o singură foaie: obiective, pași și revizuire săptămânală. Fără aplicații complicate, doar hârtie și 15 minute.",
            "/coperti/planul-de-o-pagina.webp"),
        new("Zero notificări", "Maria Dumitrescu", "Productivitate", 54.00m, 40,
            "Cum îți recâștigi atenția într-o lume care o cere pe toată. Reguli practice pentru telefon, e-mail și întâlniri.",
            "/coperti/zero-notificari.webp"),
        new("Focus fără efort", "Tudor Ionescu", "Productivitate", 59.00m, 2,
            "Despre cum funcționează concentrarea și cum o antrenezi ca pe un mușchi. Exerciții scurte și un jurnal de focus pentru 30 de zile.",
            "/coperti/focus-fara-efort.webp"),
        new("Un procent pe zi", "Cătălin Barbu", "Obiceiuri și disciplină", 47.50m, 35,
            "Progresul mic, repetat, bate entuziasmul de o zi. O carte despre răbdare, constanță și cum îți măsori evoluția fără să te descurajezi.",
            "/coperti/un-procent-pe-zi.webp"),
        new("Rutina de dimineață", "Elena Popa", "Obiceiuri și disciplină", 42.00m, 28,
            "Cum îți construiești o dimineață calmă și previzibilă, chiar dacă ai un program aglomerat. Trei rutine de bază, adaptabile după stilul tău.",
            "/coperti/rutina-de-dimineata.webp"),
        new("Disciplina nu așteaptă motivația", "Mihai Iliescu", "Obiceiuri și disciplină", 52.90m, 22,
            "Motivația vine și pleacă, sistemele rămân. Înveți să acționezi și când nu ai chef, cu reguli clare și recompense mici.",
            "/coperti/disciplina-nu-asteapta-motivatia.webp"),
        new("Lanțul de zile", "Sorina Matei", "Obiceiuri și disciplină", 36.00m, 45,
            "Povestea unei idei simple: nu rupe lanțul. Cum folosești seriile de zile consecutive ca să îți fixezi obiceiuri noi.",
            "/coperti/lantul-de-zile.webp"),
        new("Începe mic", "Alexandru Radu", "Obiceiuri și disciplină", 38.50m, 50,
            "Primul pas trebuie să fie ridicol de mic. O carte despre cum eviți amânarea și transformi intențiile în acțiune.",
            "/coperti/incepe-mic.webp"),
        new("Ascultă ca să înțelegi", "Laura Georgescu", "Comunicare și relații", 45.00m, 20,
            "Ascultarea activă explicată pe înțelesul tuturor. Exerciții pentru discuții acasă, la birou și în conflicte.",
            "/coperti/asculta-ca-sa-intelegi.webp"),
        new("Conversații dificile", "Daniel Neagu", "Comunicare și relații", 57.00m, 0,
            "Cum abordezi subiectele pe care le eviți: feedback, dezacorduri, vești proaste. Structuri simple și formulări care ajută.",
            "/coperti/conversatii-dificile.webp"),
        new("Spune nu cu blândețe", "Anca Constantin", "Comunicare și relații", 41.90m, 32,
            "Ghid despre refuzul politicos, dar ferm. Fraze gata de folosit și modul în care îți protejezi timpul fără să strici relații.",
            "/coperti/spune-nu-cu-blandete.webp"),
        new("Granițe sănătoase", "Paul Munteanu", "Comunicare și relații", 48.00m, 1,
            "Ce sunt limitele personale, cum le recunoști și cum le comunici. Cu exemple din familie, prietenie și muncă.",
            "/coperti/granite-sanatoase.webp"),
        new("Arta întrebării", "Diana Toma", "Comunicare și relații", 43.50m, 24,
            "Întrebările bune deschid conversații și aduc claritate. Un set de tipare de întrebări pe care le poți folosi imediat.",
            "/coperti/arta-intrebarii.webp"),
        new("Mintea care crește", "Bogdan Preda", "Mindset și motivație", 55.00m, 19,
            "Despre mentalitatea de creștere și felul în care îți schimbi relația cu provocările. Cu povești, studii și exerciții de reflecție.",
            "/coperti/mintea-care-creste.webp"),
        new("Eșecul ca profesor", "Raluca Dobre", "Mindset și motivație", 46.90m, 33,
            "Cum extragi lecții din greșeli fără să te blochezi în rușine. Un cadru în patru pași pentru a o lua de la capăt.",
            "/coperti/esecul-ca-profesor.webp"),
        new("Curajul de a începe", "Ștefan Marin", "Mindset și motivație", 40.00m, 38,
            "Frica de început e normală. Cartea te ajută să o recunoști, să o micșorezi și să faci primul pas în ciuda ei.",
            "/coperti/curajul-de-a-incepe.webp"),
        new("Încrederea se construiește", "Cristina Lazăr", "Mindset și motivație", 50.00m, 21,
            "Încrederea de sine ca abilitate, nu ca trăsătură înnăscută. Exerciții zilnice și un plan pentru 60 de zile.",
            "/coperti/increderea-se-construieste.webp"),
        new("Gânduri care te țin pe loc", "Adrian Tănase", "Mindset și motivație", 44.90m, 29,
            "Un catalog al convingerilor limitative frecvente și al modurilor de a le contesta. Pe scurt: cum să nu mai crezi tot ce gândești.",
            "/coperti/ganduri-care-te-tin-pe-loc.webp"),
    ];

    // Idempotent: daca exista deja produse, nu face nimic.
    public static async Task SeedAsync(EcommerceDbContext db)
    {
        if (await db.Produse.AnyAsync())
            return;

        // categoriile exista deja (HasData); le legam dupa nume
        var categorii = await db.Categorii.ToDictionaryAsync(c => c.Nume, c => c.Id);

        db.Produse.AddRange(Carti.Select(c => new Produs
        {
            Nume = c.Titlu,
            Autor = c.Autor,
            Descriere = c.Descriere,
            Pret = c.Pret,
            Stoc = c.Stoc,
            ImagineUrl = c.Imagine,
            CategorieId = categorii[c.Categorie]
        }));

        await db.SaveChangesAsync();
    }
}
