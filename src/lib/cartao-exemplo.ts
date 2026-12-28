export const NOME_EXEMPLO = "Ana Lima";
/** The sample student's real card: it also works at the gate. */
export const CODIGO_EXEMPLO = "SIB-7K2MQ9XA";
export const NOME_MAXIMO = 32;

/** Sample code for the opening only: the same name always draws the same QR. Real cards use random codes. */
export function codigoDeExemplo(nome: string): string {
  const chave = nome.trim().toLowerCase();
  if (chave === NOME_EXEMPLO.toLowerCase()) return CODIGO_EXEMPLO;
  let h = 2166136261;
  for (const c of chave) h = Math.imul(h ^ c.codePointAt(0)!, 16777619);
  return `SIB-${(h >>> 0).toString(36).toUpperCase().padStart(8, "0")}`;
}
