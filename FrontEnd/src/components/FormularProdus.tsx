import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../auth/AuthContext";
import { EroareValidare, aruncaEroareDinRaspuns } from "../utils/erori";
import { useCategorii } from "../hooks/useCategorii";

interface ProdusCreateDto {
  nume: string;
  autor: string;
  descriere: string;
  pret: number;
  stoc: number;
  categorieId: number | null;
}

async function adaugaProdus(produsNou: ProdusCreateDto, token: string | null) {
  const response = await fetch("https://localhost:7245/produse", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(produsNou),
  });

  if (!response.ok) {
    await aruncaEroareDinRaspuns(response, "Eroare la adăugarea produsului");
  }

  return response.json();
}

function FormularProdus() {
  const [nume, setNume] = useState("");
  const [descriere, setDescriere] = useState("");
  const [pret, setPret] = useState(0);
  const [stoc, setStoc] = useState(0);
  const [categorieId, setCategorieId] = useState<number | null>(null);
  const [autor, setAutor] = useState("");

  const { data: categorii } = useCategorii();
  const queryClient = useQueryClient();
  const { token } = useAuth();

  const mutation = useMutation({
    mutationFn: (dto: ProdusCreateDto) => adaugaProdus(dto, token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["produse"] });
      setNume("");
      setAutor("");
      setDescriere("");
      setPret(0);
      setStoc(0);
      setCategorieId(null);
    },
  });

  const erori =
    mutation.error instanceof EroareValidare
      ? Object.values(mutation.error.errors).flat()
      : [];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate({ nume, autor, descriere, pret, stoc, categorieId });
  }

  const clasaInput =
    "rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-6"
    >
      <input
        value={nume}
        onChange={(e) => setNume(e.target.value)}
        placeholder="Nume"
        className={clasaInput}
      />
      <input
        value={autor}
        onChange={(e) => setAutor(e.target.value)}
        placeholder="Autor"
        className={clasaInput}
      />
      <input
        value={descriere}
        onChange={(e) => setDescriere(e.target.value)}
        placeholder="Descriere"
        className={clasaInput}
      />
      <input
        type="number"
        value={pret}
        onChange={(e) => setPret(Number(e.target.value))}
        placeholder="Preț"
        className={clasaInput}
      />
      <input
        type="number"
        value={stoc}
        onChange={(e) => setStoc(Number(e.target.value))}
        placeholder="Stoc"
        className={clasaInput}
      />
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
      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Adaugă produs
      </button>

      {erori.map((mesaj) => (
        <p
          key={mesaj}
          className="text-sm text-red-600 sm:col-span-2 lg:col-span-6"
        >
          {mesaj}
        </p>
      ))}
    </form>
  );
}

export default FormularProdus;
