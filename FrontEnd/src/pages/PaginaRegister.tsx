import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";

interface RegisterDto {
  email: string;
  parola: string;
  numeComplet: string;
}

interface EroareIdentity {
  code: string;
  description: string;
}

async function inregistreaza(dto: RegisterDto): Promise<void> {
  const response = await fetch("https://localhost:7245/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dto),
  });

  if (!response.ok) {
    const erori = await response.json();
    throw new Error(JSON.stringify(erori));
  }
}

function extrageErori(mesaj: string): string[] {
  try {
    const erori: EroareIdentity[] = JSON.parse(mesaj);
    return erori.map((e) => e.description);
  } catch {
    return ["Înregistrarea a eșuat"];
  }
}

function PaginaRegister() {
  const [numeComplet, setNumeComplet] = useState("");
  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");

  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: inregistreaza,
    onSuccess: () => {
      navigate("/login");
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate({ email, parola, numeComplet });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <h1 className="text-2xl font-bold text-slate-900">Înregistrare</h1>

        <div className="mt-6 space-y-4">
          <input
            value={numeComplet}
            onChange={(e) => setNumeComplet(e.target.value)}
            placeholder="Nume complet"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand focus:outline-none"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand focus:outline-none"
          />
          <input
            type="password"
            value={parola}
            onChange={(e) => setParola(e.target.value)}
            placeholder="Parolă"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand focus:outline-none"
          />
        </div>

        {mutation.isError && (
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-red-600">
            {extrageErori(mutation.error.message).map((eroare) => (
              <li key={eroare}>{eroare}</li>
            ))}
          </ul>
        )}

        <button
          type="submit"
          disabled={mutation.isPending}
          className="mt-6 w-full rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-hover disabled:opacity-50"
        >
          {mutation.isPending ? "Se înregistrează..." : "Creează cont"}
        </button>

        <p className="mt-4 text-center text-sm text-slate-600">
          Ai deja cont?{" "}
          <Link
            to="/login"
            className="font-medium text-brand hover:text-brand-hover"
          >
            Autentifică-te
          </Link>
        </p>
      </form>
    </div>
  );
}

export default PaginaRegister;
