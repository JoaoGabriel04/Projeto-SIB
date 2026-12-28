export const NOME_EXEMPLO = "Ana Lima";
export const NOME_MAXIMO = 32;

/** Sample code for the opening only: the same name always draws the same QR. Real cards use random codes. */
export function codigoDeExemplo(nome: string): string {
  let h = 2166136261;
  for (const c of nome.trim().toLowerCase()) h = Math.imul(h ^ c.codePointAt(0)!, 16777619);
  return `SIB-${(h >>> 0).toString(36).toUpperCase().padStart(7, "0")}`;
}
