import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../auth/AuthContext";
import { EroareValidare, aruncaEroareDinRaspuns } from "../utils/erori"; // modificarea 1

interface ProdusCreateDto {
  nume: string;
  descriere: string;
  pret: number;
  stoc: number;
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
    await aruncaEroareDinRaspuns(response, "Eroare la adăugarea produsului"); // modificarea 2
  }

  return response.json();
}

function FormularProdus() {
  const [nume, setNume] = useState("");
  const [descriere, setDescriere] = useState("");
  const [pret, setPret] = useState(0);
  const [stoc, setStoc] = useState(0);

  const queryClient = useQueryClient();
  const { token } = useAuth();

  const mutation = useMutation({
    mutationFn: (dto: ProdusCreateDto) => adaugaProdus(dto, token),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["produse"] });
      setNume("");
      setDescriere("");
      setPret(0);
      setStoc(0);
    },
  });

  // modificarea 3: toate mesajele de validare, într-o singură listă
  const erori =
    mutation.error instanceof EroareValidare
      ? Object.values(mutation.error.errors).flat()
      : [];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate({ nume, descriere, pret, stoc });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-5"
    >
      <input
        value={nume}
        onChange={(e) => setNume(e.target.value)}
        placeholder="Nume"
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
      />
      <input
        value={descriere}
        onChange={(e) => setDescriere(e.target.value)}
        placeholder="Descriere"
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
      />
      <input
        type="number"
        value={pret}
        onChange={(e) => setPret(Number(e.target.value))}
        placeholder="Preț"
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
      />
      <input
        type="number"
        value={stoc}
        onChange={(e) => setStoc(Number(e.target.value))}
        placeholder="Stoc"
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Adaugă produs
      </button>

      {/* modificarea 4: mesajele de validare, pe toată lățimea grilei */}
      {erori.map((mesaj) => (
        <p
          key={mesaj}
          className="text-sm text-red-600 sm:col-span-2 lg:col-span-5"
        >
          {mesaj}
        </p>
      ))}
    </form>
  );
}

export default FormularProdus;
