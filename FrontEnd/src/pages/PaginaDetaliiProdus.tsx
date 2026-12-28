import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, BookOpen } from "lucide-react";
import { useAuth } from "../auth/AuthContext";
import { useCos } from "../store/useCos";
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
  const adauga = useCos((state) => state.adauga);

  const {
    data: produs,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["produs", id],
    queryFn: () => getProdus(id!),
  });

  const epuizat = produs ? produs.stoc <= 0 : false;
  const putine = produs ? produs.stoc > 0 && produs.stoc <= 3 : false;
  const pretFormatat = produs
    ? produs.pret.toLocaleString("ro-RO", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    : "";

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-sm font-medium text-brand transition hover:text-brand-hover"
      >
        <ArrowLeft className="h-4 w-4" />
        Înapoi la catalog
      </Link>

      {isLoading && <p className="mt-6 text-slate-500">Se încarcă...</p>}
      {error && <p className="mt-6 text-red-600">Produsul nu a fost găsit</p>}

      {produs && (
        <>
          <div className="mt-6 grid gap-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2 md:gap-12 md:p-10">
            <div className="flex items-center justify-center rounded-lg bg-brand-soft p-8">
              {produs.imagineUrl ? (
                <img
                  src={produs.imagineUrl}
                  alt={produs.nume}
                  className={`aspect-[2/3] w-full max-w-xs rounded-sm object-cover shadow-lg ${
                    epuizat ? "opacity-60 grayscale" : ""
                  }`}
                />
              ) : (
                <BookOpen className="h-16 w-16 text-slate-300" />
              )}
            </div>

            <div>
              {produs.categorieNume && (
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  {produs.categorieNume}
                </p>
              )}

              <h1 className="mt-2 text-3xl font-bold leading-tight text-slate-900">
                {produs.nume}
              </h1>

              {produs.autor && (
                <p className="mt-2 text-slate-600">de {produs.autor}</p>
              )}

              <p className="mt-6 text-3xl font-bold text-slate-900">
                {pretFormatat} lei
              </p>

              <p
                className={`mt-2 flex items-center gap-2 text-sm font-medium ${
                  epuizat
                    ? "text-slate-500"
                    : putine
                      ? "text-amber-700"
                      : "text-emerald-700"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    epuizat
                      ? "bg-slate-400"
                      : putine
                        ? "bg-amber-500"
                        : "bg-emerald-500"
                  }`}
                />
                {epuizat
                  ? "Stoc epuizat"
                  : putine
                    ? produs.stoc === 1
                      ? "Ultima bucată"
                      : `Ultimele ${produs.stoc} bucăți`
                    : "În stoc"}
              </p>

              {produs.descriere && (
                <p className="mt-6 leading-relaxed text-slate-600">
                  {produs.descriere}
                </p>
              )}

              <button
                disabled={epuizat}
                onClick={() => adauga(produs)}
                className="mt-8 w-full rounded-lg bg-brand px-6 py-3 font-medium text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 md:w-auto"
              >
                {epuizat ? "Stoc epuizat" : "Adaugă în coș"}
              </button>
            </div>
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
    </div>
  );
}

export default PaginaDetaliiProdus;
