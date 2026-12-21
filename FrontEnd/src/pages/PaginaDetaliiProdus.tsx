import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "../auth/AuthContext";
import FormularEditareProdus from "../components/FormularEditareProdus";

interface Produs {
  id: number;
  nume: string;
  autor: string;
  descriere: string;
  pret: number;
  stoc: number;
  imagineUrl: string;
  categorieId: number | null;
  categorieNume: string | null;
}

async function getProdus(id: string): Promise<Produs> {
  const response = await fetch(`https://localhost:7245/produse/${id}`);
  if (!response.ok) {
    throw new Error("Produsul nu a fost găsit");
  }
  return response.json();
}

function PaginaDetaliiProdus() {
  const { id } = useParams();
  const { isAdmin } = useAuth();

  const {
    data: produs,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["produs", id],
    queryFn: () => getProdus(id!),
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-5">
          <Link
            to="/"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
          >
            ← Înapoi la catalog
          </Link>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Detalii produs
          </h1>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-8">
        {isLoading && <p className="text-slate-500">Se încarcă...</p>}
        {error && <p className="text-red-600">Produsul nu a fost găsit</p>}

        {produs && (
          <>
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              {produs.imagineUrl && (
                <img
                  src={produs.imagineUrl}
                  alt={produs.nume}
                  className="mx-auto mb-6 aspect-[2/3] w-full max-w-xs rounded-lg object-cover"
                />
              )}
              <h2 className="text-xl font-semibold text-slate-900">
                {produs.nume}
              </h2>
              {produs.categorieNume && (
                <p className="mt-1 text-sm font-medium text-indigo-600">
                  {produs.categorieNume}
                </p>
              )}
              {produs.autor && (
                <p className="mt-1 text-sm text-slate-500">de {produs.autor}</p>
              )}
              <p className="mt-2 text-slate-600">{produs.descriere}</p>
              <p className="mt-4 text-2xl font-bold text-indigo-600">
                {produs.pret} lei
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Stoc: {produs.stoc} buc.
              </p>
            </div>

            {isAdmin && (
              <FormularEditareProdus
                key={produs.id}
                id={produs.id}
                initial={{
                  nume: produs.nume,
                  autor: produs.autor,
                  descriere: produs.descriere,
                  pret: produs.pret,
                  stoc: produs.stoc,
                  imagineUrl: produs.imagineUrl,
                  categorieId: produs.categorieId,
                }}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default PaginaDetaliiProdus;
