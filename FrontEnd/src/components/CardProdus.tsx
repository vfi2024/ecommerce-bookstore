import { Link } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../auth/AuthContext";
import { useCos } from "../store/useCos"; // NOU (1)

interface CardProdusProps {
  id: number;
  nume: string;
  autor: string;
  pret: number;
  imagineUrl: string;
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

function CardProdus({ id, nume, autor, pret, imagineUrl }: CardProdusProps) {
  const queryClient = useQueryClient();
  const { token, isAdmin } = useAuth();
  const adauga = useCos((state) => state.adauga); // NOU (2)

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
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <Link to={`/produs/${id}`}>
        {imagineUrl && (
          <img
            src={imagineUrl}
            alt={nume}
            className="mb-4 aspect-[2/3] w-full rounded-lg object-cover"
          />
        )}
        <h3 className="text-lg font-semibold text-slate-900">{nume}</h3>
        {autor && <p className="mt-0.5 text-sm text-slate-500">{autor}</p>}
        <p className="mt-1 text-xl font-bold text-indigo-600">{pret} lei</p>
      </Link>

      {/* NOU (3): ambele butoane într-un div, pe același rând */}
      <div className="mt-4 flex gap-2">
        <button
          onClick={() => adauga({ id, nume, pret, imagineUrl })}
          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Adaugă în coș
        </button>
        {isAdmin && (
          <button
            onClick={handleDelete}
            className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50"
          >
            Șterge
          </button>
        )}
      </div>
    </div>
  );
}

export default CardProdus;
