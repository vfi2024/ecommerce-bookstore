import { Link } from "react-router-dom";
import { useCos } from "../store/useCos";

function PaginaCos() {
  const articole = useCos((state) => state.articole);
  const sterge = useCos((state) => state.sterge);
  const schimbaCantitatea = useCos((state) => state.schimbaCantitatea);
  const goleste = useCos((state) => state.goleste);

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
        {articole.length === 0 ? (
          <p className="text-slate-500">Coșul este gol.</p>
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
          </>
        )}
      </main>
    </div>
  );
}

export default PaginaCos;
