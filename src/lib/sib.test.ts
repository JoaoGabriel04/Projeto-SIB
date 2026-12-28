import { describe, expect, test } from "vitest";
import { CANCELADO_EXEMPLO, estadoInicial } from "./exemplos";
import { cadastrar, emitirCartao, esquemaCadastro, esquemaEstado, ler, mudarSituacao, novoCodigo, normalizarCodigo } from "./sib";

const AGORA = new Date("2026-03-10T10:00:00Z");
const inicio = () => estadoInicial(AGORA);
const codigoDe = (id: string, e = inicio()) => e.alunos.find((a) => a.id === id)!.codigo;

test("the samples are valid data, newest reading first", () => {
  const e = inicio();
  expect(esquemaEstado.safeParse(e).success).toBe(true);
  const datas = e.leituras.map((l) => Date.parse(l.quando));
  expect(datas).toEqual([...datas].sort((a, b) => b - a));
  expect(e.alunos.every((a) => normalizarCodigo(a.codigo) === a.codigo)).toBe(true);
});

describe("gate", () => {
  test.each([
    [codigoDe("ana"), "liberado", "ana"],
    [codigoDe("cecilia"), "bloqueado", "cecilia"],
    [codigoDe("elisa"), "perdido", "elisa"],
    [CANCELADO_EXEMPLO, "cancelado", "fabio"],
    ["SIB-00000000", "desconhecido", undefined],
    ["", "desconhecido", undefined],
  ])("%s is %s", (codigo, resultado, id) => {
    const r = ler(inicio(), codigo, AGORA);
    expect(r.leitura.resultado).toBe(resultado);
    expect(r.aluno?.id).toBe(id);
    expect(r.estado.leituras).toHaveLength(inicio().leituras.length + 1);
  });

  test("a hand-typed code works in lower case and without the prefix", () => {
    for (const t of ["sib-7k2mq9xa", " 7K2M Q9XA "]) expect(ler(inicio(), t, AGORA).aluno?.id).toBe("ana");
  });

  test("the same card within 3 s counts once, unless its status changed", () => {
    const um = ler(inicio(), codigoDe("ana"), AGORA);
    const em = (ms: number) => new Date(AGORA.getTime() + ms);
    expect(ler(um.estado, codigoDe("ana"), em(2900)).estado).toBe(um.estado);
    expect(ler(um.estado, codigoDe("ana"), em(3000)).estado.leituras).toHaveLength(um.estado.leituras.length + 1);
    expect(ler(mudarSituacao(um.estado, "ana", "bloqueado"), codigoDe("ana"), em(500)).leitura.resultado).toBe("bloqueado");
  });
});

test("a new card cancels the old one and works", () => {
  const e = emitirCartao(inicio(), "elisa");
  expect(ler(e, codigoDe("elisa"), AGORA).leitura.resultado).toBe("cancelado");
  expect(ler(e, codigoDe("elisa", e), AGORA).leitura.resultado).toBe("liberado");
  expect(emitirCartao(inicio(), "ninguem").cancelados).toHaveLength(1);
});

test("a registered student enters", () => {
  const { estado, aluno } = cadastrar(inicio(), { nome: "Lia Castro", matricula: "EX26100", turma: "1º Informática" });
  expect(ler(estado, aluno.codigo, AGORA).leitura.resultado).toBe("liberado");
});

test("the form reports every mistake at once", () => {
  const f = esquemaCadastro(["EX26001"]);
  const r = f.safeParse({ nome: "Ana", matricula: "ex26001", turma: "" });
  expect(r.error!.issues.map((i) => i.path[0]).sort()).toEqual(["matricula", "nome", "turma"]);
  expect(f.parse({ nome: " Lia Castro ", matricula: " ex26100 ", turma: "1º Informática" })).toEqual({ nome: "Lia Castro", matricula: "EX26100", turma: "1º Informática" });
});

test("codes are random and well formed", () => {
  const cem = new Set(Array.from({ length: 100 }, novoCodigo));
  expect(cem.size).toBe(100);
  for (const c of cem) expect(c).toMatch(/^SIB-[2-9A-HJ-NP-Z]{8}$/);
});
