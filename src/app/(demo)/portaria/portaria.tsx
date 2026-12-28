"use client";

import { Ban, Check, CircleHelp, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Esqueleto } from "@/components/esqueleto";
import { Matriz, type SINAIS } from "@/components/matriz";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { sib, useSib } from "@/lib/armazem";
import { ehHoje, horaDe } from "@/lib/datas";
import { CANCELADO_EXEMPLO } from "@/lib/exemplos";
import { normalizarCodigo, type Estado, type Resultado } from "@/lib/sib";
import { cn } from "@/lib/utils";
import { Camera } from "./camera";

type Visual = { palavra: string; fazer: string; cor: string; sinal: keyof typeof SINAIS; quadrado: string; apagado: string; Icone: typeof Check; selo: string };

const RESULTADOS: Record<Resultado, Visual> = {
  liberado: { palavra: "Liberado", fazer: "Pode entrar.", cor: "bg-menta text-tinta", sinal: "certo", quadrado: "bg-tinta", apagado: "bg-tinta/10", Icone: Check, selo: "bg-menta text-tinta" },
  bloqueado: { palavra: "Bloqueado", fazer: "Não liberar. Encaminhe à secretaria.", cor: "bg-vermelho text-white", sinal: "xis", quadrado: "bg-white", apagado: "bg-white/15", Icone: Ban, selo: "bg-vermelho text-white" },
  perdido: { palavra: "Perdido", fazer: "Não liberar. Guarde o cartão e avise a secretaria.", cor: "bg-amarelo text-tinta", sinal: "alerta", quadrado: "bg-tinta", apagado: "bg-tinta/10", Icone: TriangleAlert, selo: "bg-amarelo text-tinta" },
  cancelado: { palavra: "Cancelado", fazer: "Não liberar. Este cartão foi trocado por um novo.", cor: "bg-vermelho text-white", sinal: "xis", quadrado: "bg-white", apagado: "bg-white/15", Icone: Ban, selo: "bg-vermelho text-white" },
  desconhecido: { palavra: "Desconhecido", fazer: "Não liberar. Este código não é de nenhum cartão do SIB.", cor: "bg-tinta text-white", sinal: "duvida", quadrado: "bg-amarelo", apagado: "bg-white/10", Icone: CircleHelp, selo: "bg-tinta text-white" },
};

const ESPERA_MS = 6000;

type Mostrada = ReturnType<typeof sib.ler>;

function Painel({ mostrada }: { mostrada: Mostrada | null }) {
  const v = mostrada && RESULTADOS[mostrada.leitura.resultado];
  const palavra = v?.palavra ?? "Aproxime";
  return (
    <div
      role="status"
      aria-atomic
      className={cn(
        "@container flex min-h-80 flex-col rounded-3xl transition-colors duration-150 lg:min-h-[min(42rem,calc(100dvh-11rem))]",
        "[@media(max-height:500px)]:min-h-[min(20rem,calc(100dvh-2rem))]",
        v?.cor ?? "bg-tinta text-white",
      )}
    >
      <div className="flex flex-1 flex-col items-center justify-center gap-[clamp(0.75rem,4cqw,2rem)] p-6 text-center [@media(max-height:500px)]:gap-2 [@media(max-height:500px)]:p-4">
        <Matriz
          sinal={v?.sinal ?? "seta"}
          cor={v?.quadrado ?? "bg-menta"}
          apagado={v?.apagado ?? "bg-white/10"}
          className="aspect-square w-[min(36cqw,15rem,22dvh)] min-w-20"
        />
        <p className="max-w-full font-titulo leading-none tracking-tight" style={{ fontSize: `min(${Math.floor(112 / palavra.length)}cqw, 6rem)` }}>
          {palavra}
        </p>
        {mostrada && (
          <div className="max-w-full">
            <p className="font-titulo text-[clamp(1.25rem,5cqw,2.25rem)] leading-tight wrap-anywhere">{mostrada.aluno?.nome ?? mostrada.leitura.codigo}</p>
            {mostrada.aluno && <p className="mt-1 text-[clamp(1rem,3.4cqw,1.5rem)]">{mostrada.aluno.turma}</p>}
          </div>
        )}
        <p className="max-w-[30ch] text-[clamp(1.05rem,3.6cqw,1.5rem)] leading-snug font-semibold text-balance">
          {v?.fazer ?? "Use a câmera, digite o código ou escolha um cartão de exemplo."}
        </p>
      </div>
    </div>
  );
}

function Digitar({ aoLer }: { aoLer: (codigo: string) => void }) {
  const [codigo, setCodigo] = useState("");
  const [erro, setErro] = useState("");
  const campo = useRef<HTMLInputElement>(null);

  function enviar(e: FormEvent) {
    e.preventDefault();
    campo.current?.focus();
    if (normalizarCodigo(codigo) === "SIB-") return setErro("Digite o código que está escrito no cartão.");
    aoLer(codigo);
    setCodigo("");
  }

  return (
    <form onSubmit={enviar} noValidate>
      <label htmlFor="codigo" className="block font-semibold">
        Código do cartão
      </label>
      <div className="mt-2 flex gap-2">
        <Input
          ref={campo}
          id="codigo"
          value={codigo}
          onChange={(e) => {
            setCodigo(e.target.value);
            setErro("");
          }}
          placeholder="SIB-XXXXXXXX"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          maxLength={40}
          className="[@media(max-height:500px)]:px-2"
          aria-invalid={!!erro}
          aria-describedby={erro ? "codigo-erro" : undefined}
        />
        <Button type="submit" variant="secondary" className="[@media(max-height:500px)]:px-3">
          Ler
        </Button>
      </div>
      {erro && (
        <p id="codigo-erro" role="alert" className="mt-2 font-semibold text-vermelho">
          {erro}
        </p>
      )}
    </form>
  );
}

/** One card of each result, picked from the current data so the label stays true after edits. */
function Exemplos({ estado, aoLer }: { estado: Estado; aoLer: (codigo: string) => void }) {
  const de = (situacao: string) => estado.alunos.find((a) => a.situacao === situacao);
  const antigo = estado.cancelados.find((c) => c.codigo === CANCELADO_EXEMPLO) ?? estado.cancelados.at(-1);
  const donoAntigo = estado.alunos.find((a) => a.id === antigo?.alunoId)?.nome;
  const exemplos: { resultado: Resultado; codigo?: string; quem?: string }[] = [
    { resultado: "liberado", codigo: de("ativo")?.codigo, quem: de("ativo")?.nome },
    { resultado: "bloqueado", codigo: de("bloqueado")?.codigo, quem: de("bloqueado")?.nome },
    { resultado: "perdido", codigo: de("perdido")?.codigo, quem: de("perdido")?.nome },
    { resultado: "cancelado", codigo: antigo?.codigo, quem: donoAntigo && `Antigo de ${donoAntigo}` },
    { resultado: "desconhecido", codigo: "SIB-00000000", quem: "Código de fora" },
  ];
  return (
    <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 [@media(max-height:500px)]:grid-cols-1">
      {exemplos.map(({ resultado, codigo, quem }) => {
        const { palavra, selo, Icone } = RESULTADOS[resultado];
        return (
          <li key={resultado}>
            <button
              type="button"
              disabled={!codigo}
              onClick={() => codigo && aoLer(codigo)}
              className="flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-xl bg-menta-clara p-2 text-left transition-transform duration-150 hover:bg-menta/40 active:scale-98 disabled:cursor-default disabled:opacity-60"
            >
              <span aria-hidden className={cn("grid size-10 shrink-0 place-items-center rounded-[22%]", selo)}>
                <Icone className="size-5" strokeWidth={2.5} />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block font-semibold">{palavra}</span>
                <span className="block truncate text-tinta-suave">{quem ?? "Nenhum agora"}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function Entradas({ estado }: { estado: Estado }) {
  const hoje = estado.leituras.filter((l) => ehHoje(l.quando));
  const liberadas = hoje.filter((l) => l.resultado === "liberado").length;
  const nomes = new Map(estado.alunos.map((a) => [a.id, a.nome]));
  return (
    <>
      <dl className="mt-4 flex gap-3">
        {[
          { rotulo: "Liberadas", total: liberadas, cor: "bg-menta" },
          { rotulo: "Barradas", total: hoje.length - liberadas, cor: "bg-menta-clara" },
        ].map(({ rotulo, total, cor }) => (
          <div key={rotulo} className={cn("flex flex-1 flex-col-reverse rounded-3xl px-5 py-4 sm:max-w-56", cor)}>
            <dt className="font-semibold">{rotulo}</dt>
            <dd className="font-titulo text-4xl leading-tight">{total}</dd>
          </div>
        ))}
      </dl>
      {hoje.length === 0 ? (
        <p className="mt-5 text-lg">Nenhuma leitura hoje. Passe o primeiro cartão.</p>
      ) : (
        <ol className="mt-3 divide-y">
          {hoje.map((l) => {
            const { palavra, selo, Icone } = RESULTADOS[l.resultado];
            return (
              <li key={l.id} className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 py-3 sm:grid-cols-[auto_1fr_auto]">
                <time dateTime={l.quando} className="row-span-2 text-tinta-suave tabular-nums sm:row-span-1">
                  {horaDe(l.quando)}
                </time>
                <span className="min-w-0 font-semibold wrap-anywhere">{(l.alunoId && nomes.get(l.alunoId)) || `Cartão desconhecido ${l.codigo}`}</span>
                <span className={cn("col-start-2 flex items-center gap-1.5 justify-self-start rounded-lg px-2.5 py-1 text-sm font-semibold sm:col-start-3", selo)}>
                  <Icone aria-hidden className="size-4" strokeWidth={2.75} />
                  {palavra}
                </span>
              </li>
            );
          })}
        </ol>
      )}
    </>
  );
}

export function Portaria() {
  const estado = useSib();
  const [mostrada, setMostrada] = useState<Mostrada | null>(null);
  const painel = useRef<HTMLDivElement>(null);

  // A new object on every read, so reading the same card again restarts the 6 s
  const aoLer = (codigo: string) => setMostrada(sib.ler(codigo));

  useEffect(() => {
    if (!mostrada) return;
    painel.current?.scrollIntoView({ block: "nearest" });
    const volta = setTimeout(() => setMostrada(null), ESPERA_MS);
    return () => clearTimeout(volta);
  }, [mostrada]);

  return (
    <>
      <h1 className="font-titulo text-3xl">Portaria</h1>
      <div className="mt-5 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-8 [@media(max-width:899px)_and_(min-width:600px)_and_(max-height:500px)]:grid-cols-[minmax(0,1fr)_13rem] [@media(max-height:500px)]:gap-4">
        <div ref={painel} className="scroll-mt-4 lg:sticky lg:top-6 [@media(max-height:500px)]:sticky [@media(max-height:500px)]:top-4">
          <Painel mostrada={mostrada} />
        </div>
        <div className="flex min-w-0 flex-col gap-6">
          <Camera aoLer={aoLer} />
          <Digitar aoLer={aoLer} />
          <section aria-labelledby="exemplos">
            <h2 id="exemplos" className="mb-2 font-semibold">
              Cartões de exemplo
            </h2>
            {estado ? <Exemplos estado={estado} aoLer={aoLer} /> : <Esqueleto className="h-[19.5rem]" />}
          </section>
        </div>
      </div>
      <section aria-labelledby="hoje" className="mt-12">
        <h2 id="hoje" className="font-titulo text-2xl">
          Entradas de hoje
        </h2>
        {estado ? <Entradas estado={estado} /> : <Esqueleto className="mt-4 h-72" />}
      </section>
    </>
  );
}
