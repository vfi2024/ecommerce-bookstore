import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

interface LoginDto {
  email: string;
  parola: string;
}

interface LoginRaspuns {
  token: string;
}

async function autentifica(dto: LoginDto): Promise<LoginRaspuns> {
  const response = await fetch("https://localhost:7245/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dto),
  });

  if (!response.ok) {
    throw new Error("Email sau parolă incorecte");
  }

  return response.json();
}

function PaginaLogin() {
  const [email, setEmail] = useState("");
  const [parola, setParola] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: autentifica,
    onSuccess: (data) => {
      login(data.token);
      navigate("/");
    },
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    mutation.mutate({ email, parola });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-8 shadow-sm"
      >
        <h1 className="text-2xl font-bold text-slate-900">Autentificare</h1>

        <div className="mt-6 space-y-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
          <input
            type="password"
            value={parola}
            onChange={(e) => setParola(e.target.value)}
            placeholder="Parolă"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>

        {mutation.isError && (
          <p className="mt-4 text-sm text-red-600">{mutation.error.message}</p>
        )}

        <button
          type="submit"
          disabled={mutation.isPending}
          className="mt-6 w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {mutation.isPending ? "Se autentifică..." : "Autentificare"}
        </button>

        <Link
          to="/"
          className="mt-4 block text-center text-sm text-indigo-600 hover:text-indigo-800"
        >
          ← Înapoi la catalog
        </Link>

        <p className="mt-4 text-center text-sm text-slate-600">
          Nu ai cont?{" "}
          <Link
            to="/register"
            className="font-medium text-indigo-600 hover:text-indigo-800"
          >
            Înregistrează-te{" "}
          </Link>{" "}
        </p>
      </form>
    </div>
  );
}

export default PaginaLogin;
