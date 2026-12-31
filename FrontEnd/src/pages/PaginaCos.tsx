import { Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";
import { useAuth } from "../auth/AuthContext";
import { useCos } from "../store/useCos";
import type { ArticolCos } from "../store/useCos";
import { formateazaPret } from "../utils/formatPret";
import { TEXT_LIVRARE } from "../config";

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
  const numarArticole = articole.reduce((suma, a) => suma + a.cantitate, 0);

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-sm font-medium text-brand transition hover:text-brand-hover"
      >
        <ArrowLeft className="h-4 w-4" />
        Înapoi la catalog
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-slate-900">Coșul meu</h1>

      {mutation.isSuccess && (
        <div
          role="status"
          className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800"
        >
          Comanda #{mutation.data.id} a fost plasată. Total:{" "}
          {formateazaPret(mutation.data.total)} lei.
        </div>
      )}

      {articole.length === 0 ? (
        !mutation.isSuccess && (
          <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <ShoppingCart className="h-12 w-12 text-slate-300" />
            <p className="mt-4 text-lg font-medium text-slate-900">
              Coșul tău este gol
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Alege o carte din catalog și o găsești aici.
            </p>
            <Link
              to="/"
              className="mt-6 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-hover"
            >
              Vezi catalogul
            </Link>
          </div>
        )
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ul className="space-y-4">
              {articole.map((a) => (
                <li
                  key={a.id}
                  className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  {a.imagineUrl && (
                    <Link to={`/produs/${a.id}`} className="shrink-0">
                      <img
                        src={a.imagineUrl}
                        alt={a.nume}
                        className="aspect-[2/3] w-14 rounded-sm object-cover shadow"
                      />
                    </Link>
                  )}

                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/produs/${a.id}`}
                      className="font-semibold text-slate-900 transition hover:text-brand"
                    >
                      {a.nume}
                    </Link>
                    <p className="mt-1 text-sm text-slate-500">
                      {formateazaPret(a.pret)} lei / buc.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => schimbaCantitatea(a.id, a.cantitate - 1)}
                      disabled={a.cantitate <= 1}
                      aria-label="Scade cantitatea"
                      className="h-8 w-8 rounded-lg border border-slate-300 text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      −
                    </button>
                    <span className="w-6 text-center text-sm font-medium">
                      {a.cantitate}
                    </span>
                    <button
                      onClick={() => schimbaCantitatea(a.id, a.cantitate + 1)}
                      aria-label="Crește cantitatea"
                      className="h-8 w-8 rounded-lg border border-slate-300 text-slate-700 transition hover:bg-slate-100"
                    >
                      +
                    </button>
                  </div>

                  <p className="hidden w-24 text-right font-semibold text-slate-900 sm:block">
                    {formateazaPret(a.pret * a.cantitate)} lei
                  </p>

                  <button
                    onClick={() => sterge(a.id)}
                    aria-label={`Elimină ${a.nume}`}
                    className="shrink-0 rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>

            <button
              onClick={goleste}
              className="mt-4 text-sm font-medium text-slate-500 transition hover:text-red-600"
            >
              Golește coșul
            </button>
          </div>

          <aside className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24 lg:self-start">
            <h2 className="text-lg font-semibold text-slate-900">
              Rezumat comandă
            </h2>

            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-600">Produse ({numarArticole})</dt>
                <dd className="font-medium text-slate-900">
                  {formateazaPret(total)} lei
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-600">Livrare</dt>
                <dd className="font-medium text-emerald-700">{TEXT_LIVRARE}</dd>
              </div>
            </dl>

            <div className="mt-4 flex items-baseline justify-between border-t border-slate-200 pt-4">
              <span className="font-medium text-slate-900">Total</span>
              <span className="text-2xl font-bold text-slate-900">
                {formateazaPret(total)} lei
              </span>
            </div>

            <button
              onClick={() => mutation.mutate()}
              disabled={mutation.isPending || !token}
              className="mt-6 w-full rounded-lg bg-brand px-4 py-3 text-sm font-medium text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-50"
            >
              {mutation.isPending ? "Se trimite..." : "Plasează comanda"}
            </button>

            {!token && (
              <p className="mt-3 text-sm text-slate-500">
                <Link
                  to="/login"
                  className="font-medium text-brand hover:text-brand-hover"
                >
                  Autentifică-te
                </Link>{" "}
                ca să poți plasa comanda.
              </p>
            )}

            {mutation.isError && (
              <p role="alert" className="mt-3 text-sm text-red-600">
                {mutation.error.message}
              </p>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default PaginaCos;
