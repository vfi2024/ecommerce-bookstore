import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../auth/AuthContext";
import EroareCamp from "./EroareCamp";
import { EroareValidare, aruncaEroareDinRaspuns } from "../utils/erori";
import { useCategorii } from "../hooks/useCategorii";

interface ProdusUpdateDto {
  nume: string;
  autor: string;
  descriere: string;
  pret: number;
  stoc: number;
  imagineUrl: string;
  categorieId: number | null;
}

interface FormularEditareProdusProps {
  id: number;
  initial: ProdusUpdateDto;
}

async function editeazaProdus(
  id: number,
  dto: ProdusUpdateDto,
  token: string | null,
) {
  const response = await fetch(`https://localhost:7245/produse/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(dto),
  });

  if (!response.ok) {
    await aruncaEroareDinRaspuns(response, "Eroare editare produs");
  }
}

function FormularEditareProdus({ id, initial }: FormularEditareProdusProps) {
  const [nume, setNume] = useState(initial.nume);
  const [autor, setAutor] = useState(initial.autor);
  const [descriere, setDescriere] = useState(initial.descriere);
  const [pret, setPret] = useState(initial.pret);
  const [stoc, setStoc] = useState(initial.stoc);
  const [imagineUrl, setImagineUrl] = useState(initial.imagineUrl);
  const [categorieId, setCategorieId] = useState<number | null>(
    initial.categorieId,
  );

  const { data: categorii } = useCategorii();
  const queryClient = useQueryClient();
  const { token } = useAuth();

  const mutation = useMutation({
    mutationFn: (dto: ProdusUpdateDto) => editeazaProdus(id, dto, token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["produse"] });
      queryClient.invalidateQueries({ queryKey: ["produs", String(id)] });
    },
  });

  const eroriCamp: Record<string, string[]> =
    mutation.error instanceof EroareValidare ? mutation.error.errors : {};

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate({
      nume,
      autor,
      descriere,
      pret,
      stoc,
      imagineUrl,
      categorieId,
    });
  }

  const clasaInput =
    "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 space-y-3 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="text-lg font-semibold text-slate-900">
        Editează produsul
      </h2>

      <input
        value={nume}
        onChange={(e) => setNume(e.target.value)}
        placeholder="Nume"
        className={clasaInput}
      />
      <EroareCamp mesaje={eroriCamp.Nume} />
      <input
        value={autor}
        onChange={(e) => setAutor(e.target.value)}
        placeholder="Autor"
        className={clasaInput}
      />
      <EroareCamp mesaje={eroriCamp.Autor} />
      <input
        value={descriere}
        onChange={(e) => setDescriere(e.target.value)}
        placeholder="Descriere"
        className={clasaInput}
      />
      <EroareCamp mesaje={eroriCamp.Descriere} />
      <input
        type="number"
        value={pret}
        onChange={(e) => setPret(Number(e.target.value))}
        placeholder="Preț"
        className={clasaInput}
      />
      <EroareCamp mesaje={eroriCamp.Pret} />
      <input
        type="number"
        value={stoc}
        onChange={(e) => setStoc(Number(e.target.value))}
        placeholder="Stoc"
        className={clasaInput}
      />
      <EroareCamp mesaje={eroriCamp.Stoc} />
      <input
        value={imagineUrl}
        onChange={(e) => setImagineUrl(e.target.value)}
        placeholder="Adresa imaginii"
        className={clasaInput}
      />
      <EroareCamp mesaje={eroriCamp.ImagineUrl} />
      <select
        value={categorieId ?? ""}
        onChange={(e) =>
          setCategorieId(e.target.value === "" ? null : Number(e.target.value))
        }
        className={clasaInput}
      >
        <option value="">Fără categorie</option>
        {categorii?.map((c) => (
          <option key={c.id} value={c.id}>
            {c.nume}
          </option>
        ))}
      </select>
      <EroareCamp mesaje={eroriCamp.CategorieId} />

      {mutation.isError && !(mutation.error instanceof EroareValidare) && (
        <p className="text-sm text-red-600">{mutation.error.message}</p>
      )}
      {mutation.isSuccess && (
        <p className="text-sm text-green-600">Produsul a fost actualizat.</p>
      )}

      <button
        type="submit"
        disabled={mutation.isPending}
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {mutation.isPending ? "Se salvează..." : "Salvează modificările"}
      </button>
    </form>
  );
}

export default FormularEditareProdus;
