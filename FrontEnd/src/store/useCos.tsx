import { create } from "zustand";
import { persist } from "zustand/middleware";

// Un articol din coș: un produs plus cantitatea
export interface ArticolCos {
  id: number;
  nume: string;
  pret: number;
  imagineUrl: string;
  cantitate: number;
}

// Forma store-ului: o stare (articole) și acțiunile care o modifică
interface CosState {
  articole: ArticolCos[];
  adauga: (produs: Omit<ArticolCos, "cantitate">) => void;
  sterge: (id: number) => void;
  schimbaCantitatea: (id: number, cantitate: number) => void;
  goleste: () => void;
}

export const useCos = create<CosState>()(
  persist(
    (set) => ({
      // starea inițială: coș gol
      articole: [],

      // adaugă un produs; dacă e deja în coș, crește cantitatea cu 1
      adauga: (produs) =>
        set((state) => {
          const existent = state.articole.find((a) => a.id === produs.id);
          if (existent) {
            return {
              articole: state.articole.map((a) =>
                a.id === produs.id ? { ...a, cantitate: a.cantitate + 1 } : a,
              ),
            };
          }
          return { articole: [...state.articole, { ...produs, cantitate: 1 }] };
        }),

      // scoate un articol din coș
      sterge: (id) =>
        set((state) => ({
          articole: state.articole.filter((a) => a.id !== id),
        })),

      // setează cantitatea unui articol la o valoare nouă
      schimbaCantitatea: (id, cantitate) =>
        set((state) => ({
          articole: state.articole.map((a) =>
            a.id === id ? { ...a, cantitate: cantitate } : a,
          ),
        })),

      // golește coșul
      goleste: () => set({ articole: [] }),
    }),
    { name: "cos" }, // cheia din localStorage, sub care se salvează coșul
  ),
);
