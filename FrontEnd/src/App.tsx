import { Routes, Route, Link } from "react-router-dom";
import CardProdus from "./components/CardProdus";
import FormularProdus from "./components/FormularProdus";
import PaginaDetaliiProdus from "./pages/PaginaDetaliiProdus";
import PaginaLogin from "./pages/PaginaLogin";
import PaginaRegister from "./pages/PaginaRegister";
import PaginaCos from "./pages/PaginaCos"; // NOU
import { useAuth } from "./auth/AuthContext";
import { useCos } from "./store/useCos"; // NOU
import { useState } from "react";
import { useQuery, keepPreviousData } from "@tanstack/react-query";

interface Produs {
  id: number;
  nume: string;
  pret: number;
  imagineUrl: string;
  categorieNume: string | null;
}

interface RezultatPaginat<T> {
  items: T[];
  total: number;
  pagina: number;
  dimensiunePagina: number;
}

const DIMENSIUNE_PAGINA = 6;

async function getProduse(pagina: number): Promise<RezultatPaginat<Produs>> {
  const response = await fetch(
    `https://localhost:7245/produse?pagina=${pagina}&dimensiunePagina=${DIMENSIUNE_PAGINA}`,
  );
  if (!response.ok) throw new Error("Eroare la încărcarea produselor");
  return response.json();
}

function ListaProduse() {
  const { token, isAdmin, logout } = useAuth();

  // NOU: numărul de bucăți din coș (suma cantităților)
  const numarArticole = useCos((state) =>
    state.articole.reduce((suma, a) => suma + a.cantitate, 0),
  );

  const [pagina, setPagina] = useState(1);

  const { data, isLoading, error } = useQuery({
    queryKey: ["produse", pagina],
    queryFn: () => getProduse(pagina),
    placeholderData: keepPreviousData,
  });

  const totalPagini = data ? Math.ceil(data.total / DIMENSIUNE_PAGINA) : 1;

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
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <h1 className="text-2xl font-bold text-slate-900">Catalog Produse</h1>

          {/* NOU: linkul spre coș + butonul de autentificare/deconectare */}
          <div className="flex items-center gap-4">
            <Link
              to="/cos"
              className="text-sm font-medium text-slate-700 hover:text-indigo-800"
            >
              Coș ({numarArticole})
            </Link>
            {token ? (
              <button
                onClick={logout}
                className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
              >
                Deconectare
              </button>
            ) : (
              <Link
                to="/login"
                className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
              >
                Autentificare
              </Link>
            )}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => setPagina((p) => p - 1)}
            disabled={pagina === 1}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Anterioara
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
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {isAdmin && <FormularProdus />}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data?.items.map((produs) => (
            <CardProdus
              key={produs.id}
              id={produs.id}
              nume={produs.nume}
              pret={produs.pret}
              imagineUrl={produs.imagineUrl}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<ListaProduse />} />
      <Route path="/produs/:id" element={<PaginaDetaliiProdus />} />
      <Route path="/login" element={<PaginaLogin />} />
      <Route path="/register" element={<PaginaRegister />} />
      <Route path="/cos" element={<PaginaCos />} /> {/* NOU */}
    </Routes>
  );
}

export default App;
