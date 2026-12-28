import { CODIGO_EXEMPLO, NOME_EXEMPLO } from "./cartao-exemplo";
import { TURMAS, type Aluno, type Estado, type Leitura } from "./sib";

/** Invented people. The codes are fixed so a sample card shown on one device is known on another. */
const ALUNOS: Aluno[] = [
  { id: "ana", nome: NOME_EXEMPLO, matricula: "EX26001", turma: TURMAS[2], codigo: CODIGO_EXEMPLO, situacao: "ativo" },
  { id: "bento", nome: "Bento Farias", matricula: "EX26002", turma: TURMAS[2], codigo: "SIB-H4TW8RCE", situacao: "ativo" },
  { id: "cecilia", nome: "Cecília Prado", matricula: "EX26003", turma: TURMAS[0], codigo: "SIB-N9FD3VJU", situacao: "bloqueado" },
  { id: "davi", nome: "Davi Moura", matricula: "EX26004", turma: TURMAS[1], codigo: "SIB-Q6YB5LSG", situacao: "ativo" },
  { id: "elisa", nome: "Elisa Rocha", matricula: "EX26005", turma: TURMAS[4], codigo: "SIB-2XPE7ZKN", situacao: "perdido" },
  { id: "fabio", nome: "Fábio Teles", matricula: "EX26006", turma: TURMAS[3], codigo: "SIB-V8GJ4MHT", situacao: "ativo" },
  { id: "helena", nome: "Helena Duarte", matricula: "EX26007", turma: TURMAS[5], codigo: "SIB-C3RU6WAF", situacao: "ativo" },
  { id: "ivo", nome: "Ivo Sampaio", matricula: "EX26008", turma: TURMAS[1], codigo: "SIB-L5NS9DYQ", situacao: "ativo" },
];

export const CANCELADO_EXEMPLO = "SIB-E7BZ2TPK";

export function estadoInicial(agora = new Date()): Estado {
  const leituras: Leitura[] = [];
  const entrada = (id: string, quando: Date) => {
    const a = ALUNOS.find((x) => x.id === id)!;
    leituras.push({ id: `ex-${leituras.length}`, quando: quando.toISOString(), codigo: a.codigo, alunoId: id, resultado: a.situacao === "ativo" ? "liberado" : a.situacao });
  };
  [["ana", 4], ["davi", 9], ["cecilia", 11], ["helena", 17], ["bento", 26]].forEach(([id, min]) => entrada(id as string, new Date(agora.getTime() - Number(min) * 60_000)));
  for (let dias = 1; dias <= 5; dias++)
    ["ana", "bento", "davi", "fabio", "helena", "ivo"].forEach((id, i) => {
      const d = new Date(agora);
      d.setDate(d.getDate() - dias);
      if (d.getDay() === 0 || d.getDay() === 6) return;
      d.setHours(7, 24 - i * 3 - dias, 0, 0);
      entrada(id, d);
    });
  return { versao: 1, alunos: ALUNOS, cancelados: [{ codigo: CANCELADO_EXEMPLO, alunoId: "fabio" }], leituras, alunoAtual: "ana" };
}
