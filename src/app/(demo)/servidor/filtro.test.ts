import { describe, expect, it } from "vitest";
import type { Aluno } from "@/lib/sib";
import { buscar, lerSituacao } from "./filtro";

const alunos: Aluno[] = [{ id: "c", nome: "Cecília Prado", matricula: "EX26003", turma: "1º Informática", codigo: "SIB-N9FD3VJU", situacao: "ativo" }];

describe("busca do servidor", () => {
  it("finds by name without accent, registration and code", () => {
    for (const t of ["cecilia", "  CECÍLIA  prado", "ex26003", "sib-n9fd", "sibn9fd3vju", ""]) expect(buscar(alunos, t)).toHaveLength(1);
    for (const t of ["davi", "-x-", "%"]) expect(buscar(alunos, t)).toHaveLength(0);
  });
  it("treats an unknown situation as all", () => {
    expect(lerSituacao("perdido")).toBe("perdido");
    expect(lerSituacao("xyz")).toBeNull();
  });
});
