import { NUME_MAGAZIN, EMAIL_CONTACT, URL_GITHUB } from "../config";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-slate-500">
        <p className="font-semibold text-slate-700">{NUME_MAGAZIN}</p>
        <p className="mt-1">
          Proiect demonstrativ: cărțile, autorii și datele sunt fictive.
          Conținutul nu înlocuiește sfatul medical.
        </p>
        <p className="mt-3">
          <a
            className="text-indigo-600 hover:underline"
            href={`mailto:${EMAIL_CONTACT}`}
          >
            {EMAIL_CONTACT}
          </a>
          {" · "}
          <a
            className="text-indigo-600 hover:underline"
            href={URL_GITHUB}
            target="_blank"
            rel="noreferrer"
          >
            Cod sursă pe GitHub
          </a>
        </p>
        <p className="mt-3">
          © {new Date().getFullYear()} {NUME_MAGAZIN}
        </p>
      </div>
    </footer>
  );
}
