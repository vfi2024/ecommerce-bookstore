import { useQuery } from "@tanstack/react-query";
import { Routes, Route, Link } from "react-router-dom";
import CardProdus from "./components/CardProdus";
import FormularProdus from "./components/FormularProdus";
import PaginaDetaliiProdus from "./pages/PaginaDetaliiProdus";
import PaginaLogin from "./pages/PaginaLogin";
import PaginaRegister from "./pages/PaginaRegister";
import PaginaCos from "./pages/PaginaCos"; // NOU
import { useAuth } from "./auth/AuthContext";
import { useCos } from "./store/useCos"; // NOU

interface Produs {
  id: number;
  nume: string;
  pret: number;
  imagineUrl: string;
}

async function getProduse(): Promise<Produs[]> {
  const response = await fetch("https://localhost:7245/produse");
  return response.json();
}

function ListaProduse() {
  const { token, isAdmin, logout } = useAuth();

  // NOU: numărul de bucăți din coș (suma cantităților)
  const numarArticole = useCos((state) =>
    state.articole.reduce((suma, a) => suma + a.cantitate, 0),
  );

  const {
    data: produse,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["produse"],
    queryFn: getProduse,
  });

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
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {isAdmin && <FormularProdus />}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {produse?.map((produs) => (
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
