import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useAuth } from "../auth/AuthContext";
import { useCos } from "../store/useCos";
import { NUME_MAGAZIN } from "../config";

export default function Navbar() {
  const { token, logout } = useAuth();
  const numarArticole = useCos((state) =>
    state.articole.reduce((suma, a) => suma + a.cantitate, 0),
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo.svg" alt="" className="h-9 w-9" />
          <span className="text-lg font-bold tracking-tight text-brand">
            {NUME_MAGAZIN}
          </span>
        </Link>

        <nav className="flex items-center gap-5">
          <Link
            to="/cos"
            className="relative text-slate-700 transition hover:text-brand"
            aria-label="Coș"
          >
            <ShoppingCart className="h-6 w-6" />
            {numarArticole > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-xs font-medium text-white">
                {numarArticole}
              </span>
            )}
          </Link>

          {token ? (
            <button
              onClick={logout}
              className="text-sm font-medium text-brand transition hover:text-brand-hover"
            >
              Deconectare
            </button>
          ) : (
            <Link
              to="/login"
              className="text-sm font-medium text-brand transition hover:text-brand-hover"
            >
              Autentificare
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
