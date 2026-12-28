"use client";

import { useSyncExternalStore } from "react";
import { estadoInicial } from "./exemplos";
import * as regras from "./sib";

const CHAVE = "sib-demonstracao";
const ouvintes = new Set<() => void>();
let atual: regras.Estado | null = null;

function carregar(): regras.Estado {
  try {
    const lido = regras.esquemaEstado.safeParse(JSON.parse(localStorage.getItem(CHAVE) ?? "null"));
    if (lido.success) return lido.data;
  } catch {} // blocked storage or broken JSON: start from the samples
  return estadoInicial();
}

const estado = () => (atual ??= carregar());

function guardar(novo: regras.Estado) {
  atual = novo;
  try {
    localStorage.setItem(CHAVE, JSON.stringify(novo));
  } catch {} // private mode or full storage: the demo still works until the page closes
  ouvintes.forEach((f) => f());
}

function assinar(f: () => void) {
  // Another tab changed the data: a card blocked there is blocked here
  const outraAba = (e: StorageEvent) => {
    if (e.key !== CHAVE && e.key !== null) return;
    atual = null;
    f();
  };
  ouvintes.add(f);
  addEventListener("storage", outraAba);
  return () => {
    ouvintes.delete(f);
    removeEventListener("storage", outraAba);
  };
}

/** Null while the page has not read the browser's data yet: show the skeleton. */
export const useSib = () => useSyncExternalStore(assinar, estado, () => null);

export const sib = {
  ler(codigo: string) {
    const r = regras.ler(estado(), codigo);
    if (r.estado !== estado()) guardar(r.estado);
    return { leitura: r.leitura, aluno: r.aluno };
  },
  cadastrar(dados: regras.DadosCadastro) {
    const r = regras.cadastrar(estado(), dados);
    guardar(r.estado);
    return r.aluno;
  },
  mudarSituacao: (id: string, situacao: regras.Situacao) => guardar(regras.mudarSituacao(estado(), id, situacao)),
  emitirCartao: (id: string) => guardar(regras.emitirCartao(estado(), id)),
  verComo: (id: string) => guardar({ ...estado(), alunoAtual: id }),
  recomecar: () => guardar(estadoInicial()),
};
