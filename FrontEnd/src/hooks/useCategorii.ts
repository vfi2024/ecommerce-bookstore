import { useQuery } from "@tanstack/react-query";

export interface Categorie {
  id: number;
  nume: string;
}

async function getCategorii(): Promise<Categorie[]> {
  const response = await fetch("https://localhost:7245/categorii");
  if (!response.ok) throw new Error("Eroare la încărcarea categoriilor");
  return response.json();
}

export function useCategorii() {
  return useQuery({ queryKey: ["categorii"], queryFn: getCategorii });
}
