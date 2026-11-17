import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuth } from "../auth/AuthContext"; // NOU (1)

interface ProdusCreateDto {
  nume: string;
  descriere: string;
  pret: number;
  stoc: number;
}

async function adaugaProdus(produsNou: ProdusCreateDto, token: string | null) {
  // NOU (2): token ca parametru
  const response = await fetch("https://localhost:7245/produse", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`, // NOU (2): header-ul cu token
    },
    body: JSON.stringify(produsNou),
  });

  if (!response.ok) {
    throw new Error("Eroare la adăugarea produsului");
  }

  return response.json();
}

function FormularProdus() {
  const [nume, setNume] = useState("");
  const [descriere, setDescriere] = useState("");
  const [pret, setPret] = useState(0);
  const [stoc, setStoc] = useState(0);

  const queryClient = useQueryClient();
  const { token } = useAuth(); // NOU (3)

  const mutation = useMutation({
    mutationFn: (dto: ProdusCreateDto) => adaugaProdus(dto, token), // NOU (4)
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["produse"] });
      setNume("");
      setDescriere("");
      setPret(0);
      setStoc(0);
    },
  });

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
    </form>
  );
}

export default FormularProdus;
