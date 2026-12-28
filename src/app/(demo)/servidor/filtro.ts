import type { Aluno, Situacao } from "@/lib/sib";

const semAcento = (t: string) => t.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
const soSinais = (t: string) => semAcento(t).replace(/[^a-z0-9]/g, "");

/** Name, registration or card code, ignoring accents; the code also without its hyphen. */
export function buscar(alunos: Aluno[], busca: string): Aluno[] {
  const texto = semAcento(busca).replace(/\s+/g, " ");
  if (!texto) return alunos;
  const sinais = soSinais(busca);
  return alunos.filter((a) => semAcento(`${a.nome}\n${a.matricula}\n${a.codigo}`).includes(texto) || (sinais !== "" && soSinais(a.codigo).includes(sinais)));
}

export const lerSituacao = (valor: string | null): Situacao | null => (valor === "ativo" || valor === "bloqueado" || valor === "perdido" ? valor : null);

export const FILTROS: { valor: Situacao | null; nome: string; marca: string }[] = [
  { valor: null, nome: "Todos", marca: "bg-folha" },
  { valor: "ativo", nome: "Ativos", marca: "bg-menta" },
  { valor: "bloqueado", nome: "Bloqueados", marca: "bg-vermelho" },
  { valor: "perdido", nome: "Perdidos", marca: "bg-amarelo" },
];
