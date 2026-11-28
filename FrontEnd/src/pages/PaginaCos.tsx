import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "../auth/AuthContext";
import { useCos } from "../store/useCos";
import type { ArticolCos } from "../store/useCos";

async function plaseazaComanda(articole: ArticolCos[], token: string | null) {
  const response = await fetch("https://localhost:7245/comenzi", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      linii: articole.map((a) => ({ produsId: a.id, cantitate: a.cantitate })),
    }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.title ?? "Eroare la plasarea comenzii");
  }

  return response.json();
}

function PaginaCos() {
  const articole = useCos((state) => state.articole);
  const sterge = useCos((state) => state.sterge);
  const schimbaCantitatea = useCos((state) => state.schimbaCantitatea);
  const goleste = useCos((state) => state.goleste);
  const { token } = useAuth();

  const mutation = useMutation({
    mutationFn: () => plaseazaComanda(articole, token),
    onSuccess: () => {
      goleste();
    },
  });

  const total = articole.reduce((suma, a) => suma + a.pret * a.cantitate, 0);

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
          <h1 className="mt-2 text-2xl font-bold text-slate-900">Coșul meu</h1>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-8">
        {mutation.isSuccess && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800">
            Comanda #{mutation.data.id} a fost plasată. Total:{" "}
            {mutation.data.total.toFixed(2)} lei.
          </div>
        )}

        {articole.length === 0 ? (
          !mutation.isSuccess && (
            <p className="text-slate-500">Coșul este gol.</p>
          )
        ) : (
          <>
            <ul className="space-y-4">
              {articole.map((a) => (
                <li
                  key={a.id}
                  className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  {a.imagineUrl && (
                    <img
                      src={a.imagineUrl}
                      alt={a.nume}
                      className="h-16 w-24 rounded-lg object-cover"
                    />
                  )}

                  <div className="flex-1">
                    <h2 className="font-semibold text-slate-900">{a.nume}</h2>
                    <p className="text-sm text-slate-500">{a.pret} lei</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => schimbaCantitatea(a.id, a.cantitate - 1)}
                      disabled={a.cantitate <= 1}
                      className="h-8 w-8 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-50"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm font-medium">
                      {a.cantitate}
                    </span>
                    <button
                      onClick={() => schimbaCantitatea(a.id, a.cantitate + 1)}
                      className="h-8 w-8 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => sterge(a.id)}
                    className="text-sm font-medium text-red-600 hover:text-red-800"
                  >
                    Elimină
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <button
                onClick={goleste}
                className="text-sm font-medium text-slate-600 hover:text-slate-900"
              >
                Golește coșul
              </button>
              <p className="text-lg font-bold text-slate-900">
                Total:{" "}
                <span className="text-indigo-600">{total.toFixed(2)} lei</span>
              </p>
            </div>

            <button
              onClick={() => mutation.mutate()}
              disabled={mutation.isPending || !token}
              className="mt-4 w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {mutation.isPending ? "Se trimite..." : "Plasează comanda"}
            </button>
            {!token && (
              <p className="mt-2 text-sm text-slate-500">
                Autentifică-te ca să poți plasa comanda.
              </p>
            )}

            {mutation.isError && (
              <p role="alert" className="mt-3 text-sm text-red-600">
                {mutation.error.message}
              </p>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default PaginaCos;
