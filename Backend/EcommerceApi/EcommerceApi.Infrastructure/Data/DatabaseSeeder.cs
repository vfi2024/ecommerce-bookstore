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
        new("Zece minute de liniște", "Irina Vlad", "Meditație și mindfulness", 42.00m, 30,
            "Un program de meditație pentru începători, cu sesiuni de câte zece minute. Explicații simple, exerciții ghidate în scris și un jurnal pentru primele patru săptămâni.",
            "/coperti/zece-minute-de-liniste.webp"),
        new("Atenția blândă", "Matei Oprea", "Meditație și mindfulness", 46.50m, 2,
            "Cum observi gândurile fără să te lupți cu ele. O carte despre atenție, răbdare și felul în care te privești pe tine însuți.",
            "/coperti/atentia-blanda.webp"),
        new("Respiră, observă, lasă să treacă", "Ioana Cristea", "Meditație și mindfulness", 49.00m, 22,
            "Practici scurte de mindfulness pentru zilele aglomerate, de la drumul spre muncă până la seară. Fiecare capitol se citește în cinci minute.",
            "/coperti/respira-observa-lasa-sa-treaca.webp"),
        new("Grădina minții", "Sergiu Anghel", "Meditație și mindfulness", 39.90m, 35,
            "O metaforă folosită pe parcursul întregii cărți: mintea ca grădină pe care o îngrijești zilnic. Cu exerciții de reflecție și întrebări pentru jurnal.",
            "/coperti/gradina-mintii.webp"),
        new("Seara fără grabă", "Nadia Petrescu", "Meditație și mindfulness", 44.00m, 28,
            "Ritualuri simple pentru încheierea zilei: lumină mai slabă, ecrane oprite, câteva minute de liniște. Un ghid pentru o seară mai calmă.",
            "/coperti/seara-fara-graba.webp"),
        new("Drumul spre interior", "Dan Moldovan", "Evoluție spirituală", 52.00m, 18,
            "O carte despre introspecție și sensul personal, scrisă ca un jurnal de călătorie. Povești, întrebări și mici practici de reflecție.",
            "/coperti/drumul-spre-interior.webp"),
        new("Sens și simplitate", "Alina Rusu", "Evoluție spirituală", 47.00m, 26,
            "Cum alegi ce contează cu adevărat și renunți la restul. Un ghid despre valori, priorități și o viață mai puțin încărcată.",
            "/coperti/sens-si-simplitate.webp"),
        new("Ce rămâne când taci", "Vlad Dragomir", "Evoluție spirituală", 45.50m, 33,
            "Despre tăcere, singurătate aleasă și ascultarea de sine. O invitație la liniște într-o lume care cere răspunsuri imediate.",
            "/coperti/ce-ramane-cand-taci.webp"),
        new("Cercul recunoștinței", "Elena Sandu", "Evoluție spirituală", 41.00m, 40,
            "Un exercițiu zilnic de recunoștință, explicat pas cu pas, cu variante pentru dimineață, seară și momente grele.",
            "/coperti/cercul-recunostintei.webp"),
        new("Pași mici pe cărarea trezirii", "Costin Albu", "Evoluție spirituală", 55.00m, 0,
            "Un parcurs în patruzeci de zile prin practici de atenție, jurnal și reflecție. Fiecare zi are o temă scurtă și o întrebare de gândit.",
            "/coperti/pasi-mici-pe-cararea-trezirii.webp"),
        new("Plante de ceai și ritual", "Maria Pavel", "Terapii complementare", 48.00m, 24,
            "Un ghid despre ceaiurile din plante ca ritual de pauză și bunăstare. Cu povești, rețete și sfaturi de păstrare. Nu înlocuiește sfatul medical.",
            "/coperti/plante-de-ceai-si-ritual.webp"),
        new("Aromaterapie pentru acasă", "Carmen Lupu", "Terapii complementare", 53.00m, 3,
            "Introducere în uleiuri esențiale: cum le alegi, cum le păstrezi și cum le folosești cu grijă în casă. Conține un capitol despre siguranță.",
            "/coperti/aromaterapie-pentru-acasa.webp"),
        new("Masajul ca atenție", "Teodor Sima", "Terapii complementare", 50.00m, 19,
            "Tehnici simple de automasaj și masaj între apropiați, prezentate ca momente de relaxare și atenție. Nu înlocuiește consultul medical.",
            "/coperti/masajul-ca-atentie.webp"),
        new("Echilibrul zilnic", "Roxana Stoica", "Terapii complementare", 43.00m, 31,
            "Obiceiuri mici pentru un ritm mai calm: pauze, mișcare ușoară, alimentație atentă și somn de calitate. O carte practică, fără promisiuni miraculoase.",
            "/coperti/echilibrul-zilnic.webp"),
        new("Ghid de terapii complementare", "Gabriela Nistor", "Terapii complementare", 56.00m, 15,
            "O prezentare echilibrată a abordărilor complementare: ce sunt, ce nu sunt și de ce e important să discuți mereu cu medicul tău.",
            "/coperti/ghid-de-terapii-complementare.webp"),
        new("Prima mea săptămână de yoga", "Anca Dobrescu", "Yoga și respirație", 44.90m, 27,
            "Șapte zile, șapte secvențe scurte, fără echipament special. Cu fotografii de poziții, sfaturi de siguranță și întrebări frecvente.",
            "/coperti/prima-mea-saptamana-de-yoga.webp"),
        new("Respirația ca ancoră", "Paul Enache", "Yoga și respirație", 40.00m, 36,
            "Exerciții de respirație conștientă, explicate simplu, pentru momente de pauză, concentrare sau liniștire. Cu un plan de zece zile.",
            "/coperti/respiratia-ca-ancora.webp"),
        new("Salutul soarelui, pas cu pas", "Larisa Popescu", "Yoga și respirație", 46.00m, 21,
            "Secvența clasică descompusă în mișcări mici, cu variante pentru începători și pentru zile cu energie scăzută.",
            "/coperti/salutul-soarelui-pas-cu-pas.webp"),
        new("Yoga la birou", "Florin Marcu", "Yoga și respirație", 38.00m, 1,
            "Întinderi și respirații pe care le poți face la birou, în pauză, fără să schimbi hainele. Programe de cinci, zece și cincisprezece minute.",
            "/coperti/yoga-la-birou.webp"),
        new("Rutina de seară prin respirație", "Simona Ardeleanu", "Yoga și respirație", 42.50m, 29,
            "O secvență de seară cu mișcări blânde și respirație lentă, gândită ca ritual de încheiere a zilei.",
            "/coperti/rutina-de-seara-prin-respiratie.webp"),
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
