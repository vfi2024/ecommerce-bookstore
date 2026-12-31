export function formateazaPret(valoare: number): string {
  return valoare.toLocaleString("ro-RO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
