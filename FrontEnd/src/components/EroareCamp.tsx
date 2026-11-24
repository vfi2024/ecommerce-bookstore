function EroareCamp({ mesaje }: { mesaje?: string[] }) {
  if (!mesaje || mesaje.length === 0) return null;
  return (
    <ul className="mt-1 space-y-0.5 text-sm text-red-600" role="alert">
      {mesaje.map((m, i) => (
        <li key={`${i}-${m}`}>{m}</li>
      ))}{" "}
    </ul>
  );
}

export default EroareCamp;
