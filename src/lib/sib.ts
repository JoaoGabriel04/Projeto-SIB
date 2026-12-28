import { z } from "zod";

/** Rules of the SIB, with no screen and no storage: every function returns a new state. */

export const TURMAS = ["1º Informática", "2º Informática", "3º Informática", "1º Edificações", "2º Edificações", "3º Edificações"] as const;

const situacao = z.enum(["ativo", "bloqueado", "perdido"]);
const resultado = z.enum(["liberado", "bloqueado", "perdido", "cancelado", "desconhecido"]);
const aluno = z.object({ id: z.string(), nome: z.string(), matricula: z.string(), turma: z.string(), codigo: z.string(), situacao });
const leitura = z.object({ id: z.string(), quando: z.iso.datetime(), codigo: z.string(), alunoId: z.string().nullable(), resultado });

export const esquemaEstado = z.object({
  versao: z.literal(1),
  alunos: z.array(aluno).min(1),
  /** Codes of replaced cards, so the gate can say whose old card it is. */
  cancelados: z.array(z.object({ codigo: z.string(), alunoId: z.string() })),
  /** Newest first. */
  leituras: z.array(leitura),
  /** Whose screen the student area shows. */
  alunoAtual: z.string(),
});

export type Situacao = z.infer<typeof situacao>;
export type Resultado = z.infer<typeof resultado>;
export type Aluno = z.infer<typeof aluno>;
export type Leitura = z.infer<typeof leitura>;
export type Estado = z.infer<typeof esquemaEstado>;

export const esquemaCadastro = (matriculasUsadas: string[]) =>
  z.object({
    nome: z.string().trim().max(60, "Use até 60 letras.").regex(/\S\s+\S/, "Escreva nome e sobrenome."),
    matricula: z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^[A-Z0-9]{5,14}$/, "Use de 5 a 14 letras e números, sem espaços.")
      .refine((m) => !matriculasUsadas.includes(m), "Já existe um aluno com esta matrícula."),
    turma: z.enum(TURMAS, "Escolha a turma."),
  });
export type DadosCadastro = z.output<ReturnType<typeof esquemaCadastro>>;

const LETRAS = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; // 32 signs, without the look-alikes 0/O and 1/I

/** Random on purpose: the 2022 codes were sequential and could be guessed. */
export function novoCodigo(): string {
  return "SIB-" + Array.from(crypto.getRandomValues(new Uint8Array(8)), (n) => LETRAS[n % 32]).join("");
}

export const normalizarCodigo = (texto: string) => {
  const limpo = texto.toUpperCase().replace(/[^A-Z0-9]/g, "").replace(/^SIB/, "");
  return `SIB-${limpo}`;
};

const REPETICAO_MS = 3000;
const LEITURAS_GUARDADAS = 500;

/** Checks a card at the gate. The same card within 3 s is the same pass, not a new entry. */
export function ler(estado: Estado, texto: string, agora = new Date()): { estado: Estado; leitura: Leitura; aluno?: Aluno } {
  const codigo = normalizarCodigo(texto);
  const dono = estado.alunos.find((a) => a.codigo === codigo);
  const antigo = dono ? undefined : estado.cancelados.find((c) => c.codigo === codigo);
  const quem = dono ?? estado.alunos.find((a) => a.id === antigo?.alunoId);
  const resultado: Resultado = dono ? (dono.situacao === "ativo" ? "liberado" : dono.situacao) : antigo ? "cancelado" : "desconhecido";

  const ultima = estado.leituras[0];
  if (ultima && ultima.codigo === codigo && ultima.resultado === resultado && agora.getTime() - Date.parse(ultima.quando) < REPETICAO_MS)
    return { estado, leitura: ultima, aluno: quem };

  const leitura: Leitura = { id: crypto.randomUUID(), quando: agora.toISOString(), codigo, alunoId: quem?.id ?? null, resultado };
  return { estado: { ...estado, leituras: [leitura, ...estado.leituras].slice(0, LEITURAS_GUARDADAS) }, leitura, aluno: quem };
}

export function cadastrar(estado: Estado, dados: DadosCadastro): { estado: Estado; aluno: Aluno } {
  const aluno: Aluno = { id: crypto.randomUUID(), ...dados, codigo: novoCodigo(), situacao: "ativo" };
  return { estado: { ...estado, alunos: [aluno, ...estado.alunos] }, aluno };
}

export function mudarSituacao(estado: Estado, id: string, situacao: Situacao): Estado {
  return { ...estado, alunos: estado.alunos.map((a) => (a.id === id ? { ...a, situacao } : a)) };
}

/** A new card cancels the previous one for good and becomes active. */
export function emitirCartao(estado: Estado, id: string): Estado {
  const atual = estado.alunos.find((a) => a.id === id);
  if (!atual) return estado;
  return {
    ...estado,
    cancelados: [...estado.cancelados, { codigo: atual.codigo, alunoId: id }],
    alunos: estado.alunos.map((a) => (a.id === id ? { ...a, codigo: novoCodigo(), situacao: "ativo" } : a)),
  };
}
