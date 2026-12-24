import { Link } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../auth/AuthContext";
import { useCos } from "../store/useCos"; // NOU (1)
import { BookOpen } from "lucide-react";

interface CardProdusProps {
  id: number;
  nume: string;
  autor: string;
  pret: number;
  imagineUrl: string;
  stoc?: number;
  categorie?: string;
}

async function stergeProdus(id: number, token: string | null) {
  const response = await fetch(`https://localhost:7245/produse/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    throw new Error("Eroare la ștergerea produsului");
  }
}

function CardProdus({
  id,
  nume,
  autor,
  pret,
  imagineUrl,
  stoc,
  categorie,
}: CardProdusProps) {
  const queryClient = useQueryClient();
  const { token, isAdmin } = useAuth();
  const adauga = useCos((state) => state.adauga); // NOU (2)

  const epuizat = stoc !== undefined && stoc <= 0;
  const putine = stoc !== undefined && stoc > 0 && stoc <= 3;
  const pretFormatat = pret.toLocaleString("ro-RO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const mutation = useMutation({
    mutationFn: (id: number) => stergeProdus(id, token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["produse"] });
    },
  });

  function handleDelete(e: React.MouseEvent) {
    e.preventDefault();
    mutation.mutate(id);
  }

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <Link to={`/produs/${id}`} className="block flex-1">
        <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden bg-brand-soft p-6">
          {imagineUrl ? (
            <img
              src={imagineUrl}
              alt={nume}
              className={`h-full w-auto rounded-sm object-cover shadow-lg transition duration-300 group-hover:scale-105 ${
                epuizat ? "opacity-60 grayscale" : ""
              }`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-slate-300">
              <BookOpen className="h-12 w-12" />
            </div>
          )}
          {epuizat && (
            <span className="absolute left-3 top-3 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-medium text-white">
              Stoc epuizat
            </span>
          )}
          {putine && (
            <span className="absolute left-3 top-3 rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
              Ultimele {stoc} bucăți
            </span>
          )}
        </div>
        <div className="px-4 pb-3 pt-4">
          {categorie && (
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {categorie}
            </p>
          )}
          <h3 className="mt-1 text-base font-semibold leading-snug text-slate-900">
            {nume}
          </h3>
          {autor && <p className="mt-0.5 text-sm text-slate-500">{autor}</p>}
          <p className="mt-2 text-lg font-bold text-slate-900">
            {pretFormatat} lei
          </p>
        </div>
      </Link>

      {/* NOU (3): ambele butoane într-un div, pe același rând */}
      <div className="flex items-center gap-2 px-4 pb-5">
        <button
          onClick={() => adauga({ id, nume, pret, imagineUrl })}
          disabled={epuizat}
          className="flex-1 rounded-lg bg-brand px-3 py-2 text-sm font-medium text-white transition hover:bg-brand-hover disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
        >
          {epuizat ? "Stoc epuizat" : "Adaugă în coș"}
        </button>
        {isAdmin && (
          <button
            onClick={handleDelete}
            className="shrink-0 rounded-lg px-3 py-2 text-sm font-medium text-slate-400 transition hover:bg-red-50 hover:text-red-600"
          >
            Șterge
          </button>
        )}
      </div>
    </div>
  );
}

export default CardProdus;
