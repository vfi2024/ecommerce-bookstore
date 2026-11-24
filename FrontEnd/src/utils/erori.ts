export class EroareValidare extends Error {
  errors: Record<string, string[]>;

  constructor(errors: Record<string, string[]>) {
    super("Datele introduse nu sunt valide");
    this.errors = errors;
  }
}

export async function aruncaEroareDinRaspuns(
  response: Response,
  mesajImplicit: string,
): Promise<never> {
  if (response.status === 400) {
    const data = await response.json().catch(() => null);
    if (data?.errors) {
      throw new EroareValidare(data.errors);
    }
  }
  throw new Error(mesajImplicit);
}
