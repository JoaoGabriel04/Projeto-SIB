import { expect, test } from "vitest";
import { codigoDeExemplo } from "./cartao-exemplo";
import { matrizQr } from "./qr";

test("sample code is stable, ignores case and outer spaces, and changes with the name", () => {
  expect(codigoDeExemplo(" Ana Lima ")).toBe(codigoDeExemplo("ana lima"));
  expect(codigoDeExemplo("Ana Lima")).not.toBe(codigoDeExemplo("Ana Luz"));
  expect(codigoDeExemplo("")).toMatch(/^SIB-[0-9A-Z]{8}$/);
});

test("every sample code gives the same QR size, so the card never changes shape", () => {
  for (const nome of ["", "Zé", "Maria Eduarda dos Santos Alves"]) expect(matrizQr(codigoDeExemplo(nome))).toHaveLength(21);
});
