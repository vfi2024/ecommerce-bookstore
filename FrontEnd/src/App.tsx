import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import CardProdus from "./components/CardProdus";
import FormularProdus from "./components/FormularProdus";
import PaginaDetaliiProdus from "./pages/PaginaDetaliiProdus";
import PaginaLogin from "./pages/PaginaLogin";
import PaginaRegister from "./pages/PaginaRegister";
import PaginaCos from "./pages/PaginaCos"; // NOU
import { useAuth } from "./auth/AuthContext";

import { useState, type FormEvent } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

interface Produs {
  id: number;
  nume: string;
  autor: string;
  pret: number;
  imagineUrl: string;
  categorieNume: string | null;
  stoc: number;
}

interface RezultatPaginat<T> {
  items: T[];
  total: number;
  pagina: number;
  dimensiunePagina: number;
}

const DIMENSIUNE_PAGINA = 6;
interface Categorie {
  id: number;
  nume: string;
}

interface FiltreProduse {
  pagina: number;
  categorieId: number | null;
  cauta: string;
}

async function getProduse(
  filtre: FiltreProduse,
): Promise<RezultatPaginat<Produs>> {
  const params = new URLSearchParams({
    pagina: String(filtre.pagina),
    dimensiunePagina: String(DIMENSIUNE_PAGINA),
  });
  if (filtre.categorieId !== null)
    params.set("categorieId", String(filtre.categorieId));
  if (filtre.cauta) params.set("cauta", filtre.cauta);

  const response = await fetch(`https://localhost:7245/produse?${params}`);
  if (!response.ok) throw new Error("Eroare la încărcarea produselor");
  return response.json();
}

async function getCategorii(): Promise<Categorie[]> {
  const response = await fetch("https://localhost:7245/categorii");
  if (!response.ok) throw new Error("Eroare la încărcarea categoriilor");
  return response.json();
}

function ListaProduse() {
  const { isAdmin } = useAuth();

  const [pagina, setPagina] = useState(1);
  const [categorieId, setCategorieId] = useState<number | null>(null);
  const [cautaInput, setCautaInput] = useState(""); // ce scrie utilizatorul
  const [cauta, setCauta] = useState(""); // ce s-a trimis efectiv la API

  const { data: categorii } = useQuery({
    queryKey: ["categorii"],
    queryFn: getCategorii,
  });

  const { data, isLoading, error } = useQuery({
    queryKey: ["produse", pagina, categorieId, cauta],
    queryFn: () => getProduse({ pagina, categorieId, cauta }),
    placeholderData: keepPreviousData,
  });

  const totalPagini = data
    ? Math.max(1, Math.ceil(data.total / DIMENSIUNE_PAGINA))
    : 1;

  function alegeCategoria(id: number | null) {
    setCategorieId(id);
    setPagina(1);
  }

  function trimiteCautarea(e: FormEvent) {
    e.preventDefault();
    setCauta(cautaInput.trim());
    setPagina(1);
  }

  if (isLoading)
    return <p className="p-8 text-center text-slate-500">Se încarcă...</p>;
  if (error)
    return (
      <p className="p-8 text-center text-red-600">
        Eroare la încărcarea produselor
      </p>
    );

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-6xl px-6 py-8">
        {isAdmin && <FormularProdus />}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => alegeCategoria(null)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                categorieId === null
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-100"
              }`}
            >
              Toate
            </button>
            {categorii?.map((c) => (
              <button
                key={c.id}
                onClick={() => alegeCategoria(c.id)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium ${
                  categorieId === c.id
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-100"
                }`}
              >
                {c.nume}
              </button>
            ))}
          </div>

          <form onSubmit={trimiteCautarea} className="flex gap-2">
            <input
              value={cautaInput}
              onChange={(e) => setCautaInput(e.target.value)}
              placeholder="Caută după titlu sau autor..."
              className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
            />
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Caută
            </button>
          </form>
        </div>

        {data?.items.length === 0 && (
          <p className="mt-8 text-center text-slate-500">
            Nu s-au găsit produse.
          </p>
        )}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data?.items.map((produs) => (
            <CardProdus
              key={produs.id}
              id={produs.id}
              nume={produs.nume}
              autor={produs.autor}
              pret={produs.pret}
              imagineUrl={produs.imagineUrl}
              stoc={produs.stoc}
              categorie={produs.categorieNume ?? undefined}
            />
          ))}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-4">
        <button
          onClick={() => setPagina((p) => p - 1)}
          disabled={pagina === 1}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Anterioară
        </button>
        <span className="text-sm text-slate-600">
          Pagina {pagina} din {totalPagini}
        </span>
        <button
          onClick={() => setPagina((p) => p + 1)}
          disabled={pagina >= totalPagini}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Următoarea
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<ListaProduse />} />
        <Route path="/produs/:id" element={<PaginaDetaliiProdus />} />
        <Route path="/login" element={<PaginaLogin />} />
        <Route path="/register" element={<PaginaRegister />} />
        <Route path="/cos" element={<PaginaCos />} />
      </Route>
    </Routes>
  );
}

export default App;
