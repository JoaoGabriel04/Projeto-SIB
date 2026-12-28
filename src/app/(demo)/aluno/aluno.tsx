"use client";

import { Ban, Check, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Cartao } from "@/components/cartao";
import { Esqueleto } from "@/components/esqueleto";
import { Matriz } from "@/components/matriz";
import { Selo } from "@/components/selo";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { sib, useSib } from "@/lib/armazem";
import { diaDe, horaDe } from "@/lib/datas";
import { matrizQr } from "@/lib/qr";
import type { Aluno as Pessoa, Leitura, Resultado } from "@/lib/sib";
import { cn } from "@/lib/utils";
import { TelaQr } from "./tela-qr";

const AVISO = "aviso-perdi";

const BLOCO = {
  ativo: "bg-menta",
  bloqueado: "bg-vermelho text-white",
  perdido: "bg-amarelo",
} as const;

const PARADO = {
  bloqueado: { sinal: "xis", titulo: "Cartão bloqueado", texto: "Ele não abre a catraca. Procure a secretaria para saber o motivo e liberar o acesso." },
  perdido: { sinal: "alerta", titulo: "Cartão perdido", texto: "Ele não abre mais a catraca. Procure a secretaria para receber um cartão novo." },
} as const;

const RESULTADOS: Record<Resultado, { palavra: string; cor: string; Icone: typeof Check }> = {
  liberado: { palavra: "Liberada", cor: "bg-menta text-tinta", Icone: Check },
  bloqueado: { palavra: "Barrada: bloqueado", cor: "bg-vermelho text-white", Icone: Ban },
  perdido: { palavra: "Barrada: perdido", cor: "bg-amarelo text-tinta", Icone: TriangleAlert },
  cancelado: { palavra: "Barrada: cartão antigo", cor: "bg-vermelho text-white", Icone: Ban },
  desconhecido: { palavra: "Barrada: desconhecido", cor: "bg-tinta text-white", Icone: Ban },
};

const GRADE = "mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-10";

export function Aluno() {
  const estado = useSib();
  // The undo button outlives this render: it must look at the data as it is when tapped
  const recente = useRef(estado);
  useEffect(() => {
    recente.current = estado;
  });
  // Leaving the screen would freeze that ref, so the notice goes away with it
  useEffect(() => () => void toast.dismiss(AVISO), []);

  if (!estado)
    return (
      <>
        <h1 className="font-titulo text-3xl">Seu cartão</h1>
        <p className="sr-only" role="status">Carregando</p>
        <div className={GRADE}>
          <Esqueleto className="h-96 lg:h-[34rem]" />
          <Esqueleto className="h-72" />
        </div>
      </>
    );

  const aluno = estado.alunos.find((a) => a.id === estado.alunoAtual) ?? estado.alunos[0];

  function avisarPerda({ id, nome, codigo, situacao }: Pessoa) {
    sib.mudarSituacao(id, "perdido");
    toast(`Cartão de ${nome.split(" ")[0]} marcado como perdido`, {
      id: AVISO,
      duration: 12000,
      action: {
        label: "Desfazer",
        onClick: () => {
          const agora = recente.current?.alunos.find((a) => a.id === id);
          if (agora?.situacao === "perdido" && agora.codigo === codigo) sib.mudarSituacao(id, situacao);
          else toast("Não deu para desfazer: o cartão já mudou.");
        },
      },
    });
  }

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
        <h1 className="font-titulo text-3xl">Seu cartão</h1>
        <label className="flex min-w-0 items-center gap-3 font-semibold max-sm:w-full">
          <span className="shrink-0">Ver como</span>
          <select
            value={aluno.id}
            onChange={(e) => {
              toast.dismiss(AVISO);
              sib.verComo(e.target.value);
            }}
            className="h-12 w-full min-w-0 cursor-pointer rounded-xl border-2 border-tinta bg-white px-3 text-base font-normal sm:w-64"
          >
            {estado.alunos.map((a) => (
              <option key={a.id} value={a.id}>{a.nome}</option>
            ))}
          </select>
        </label>
      </div>
      <div className={GRADE}>
        <Painel key={aluno.id} aluno={aluno} avisarPerda={avisarPerda} />
        <Entradas leituras={estado.leituras.filter((l) => l.alunoId === aluno.id).slice(0, 20)} />
      </div>
    </>
  );
}

function Painel({ aluno, avisarPerda }: { aluno: Pessoa; avisarPerda: (a: Pessoa) => void }) {
  const [confirmando, setConfirmando] = useState(false);
  const titulo = useRef<HTMLHeadingElement>(null);
  const parado = aluno.situacao === "ativo" ? null : PARADO[aluno.situacao];
  const qr = matrizQr(aluno.codigo);

  return (
    <section aria-labelledby="situacao">
      <div className={cn("grid gap-5 rounded-3xl p-5 sm:p-8 [@media(max-height:500px)_and_(min-width:600px)]:grid-cols-2 [@media(max-height:500px)_and_(min-width:600px)]:items-center [@media(max-height:500px)_and_(min-width:600px)]:p-5", BLOCO[aluno.situacao])}>
        <div className="flex items-start gap-4 [@media(max-height:500px)_and_(min-width:600px)]:col-span-2">
          {parado && <Matriz sinal={parado.sinal} cor={aluno.situacao === "bloqueado" ? "bg-white" : "bg-tinta"} apagado={aluno.situacao === "bloqueado" ? "bg-white/20" : "bg-tinta/10"} className="w-14 shrink-0 sm:w-20" />}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="situacao" ref={titulo} tabIndex={-1} className="font-titulo text-xl leading-tight sm:text-2xl">{parado?.titulo ?? "Pronto para entrar"}</h2>
              {!parado && <Selo situacao={aluno.situacao} className="bg-white" />}
            </div>
            {parado && <p className="mt-2 leading-snug">{parado.texto}</p>}
          </div>
        </div>
        <div className={cn("mx-auto w-full max-w-md", parado && "opacity-50 grayscale")}>
          <Cartao nome={aluno.nome} detalhe={`${aluno.turma}, ${aluno.matricula}`} codigo={aluno.codigo} qr={qr} />
        </div>
        {/* Short phones: the button goes above the card so it shows without scrolling */}
        {!parado && (
          <div className="mx-auto w-full max-w-md [@media(max-height:600px)_and_(max-width:599px)]:row-start-2">
            <TelaQr key={aluno.codigo} nome={aluno.nome} codigo={aluno.codigo} qr={qr} />
          </div>
        )}
      </div>
      <Dialog open={confirmando} onOpenChange={setConfirmando}>
        {aluno.situacao !== "perdido" && (
          <DialogTrigger render={<Button variant="outline" className="mt-4 w-full sm:w-auto" />}>
            <TriangleAlert aria-hidden /> Perdi meu cartão
          </DialogTrigger>
        )}
        <DialogContent finalFocus={() => (aluno.situacao === "perdido" ? titulo.current : true)}>
          <DialogTitle>Avisar que perdeu o cartão?</DialogTitle>
          <DialogDescription>O cartão de {aluno.nome} para de abrir a catraca na hora. Para voltar a entrar, será preciso um cartão novo, que só o servidor emite.</DialogDescription>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Ainda está comigo</DialogClose>
            <Button variant="destructive" onClick={() => { avisarPerda(aluno); setConfirmando(false); }}>Avisar perda</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Entradas({ leituras }: { leituras: Leitura[] }) {
  // Not Map.groupBy: iPhones before iOS 17.4 lack it
  const dias = new Map<string, Leitura[]>();
  for (const l of leituras) dias.set(diaDe(l.quando), [...(dias.get(diaDe(l.quando)) ?? []), l]);
  return (
    <section aria-labelledby="entradas">
      <h2 id="entradas" className="font-titulo text-xl">Suas entradas</h2>
      {!leituras.length && <p className="mt-4 rounded-3xl bg-menta-clara p-6 leading-normal">Nenhuma entrada ainda. Mostre o cartão na portaria.</p>}
      {[...dias].map(([dia, lista]) => (
        <div key={dia} className="mt-5">
          <h3 className="font-semibold text-tinta-suave first-letter:uppercase">{dia}</h3>
          <ul className="mt-2 divide-y rounded-3xl bg-menta-clara px-5">
            {lista.map((l) => {
              const { palavra, cor, Icone } = RESULTADOS[l.resultado];
              return (
                <li key={l.id} className="flex min-h-14 items-center justify-between gap-3 py-2">
                  <time dateTime={l.quando} className="text-lg font-semibold tabular-nums">{horaDe(l.quando)}</time>
                  <span className={cn("inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-semibold", cor)}>
                    <Icone aria-hidden className="size-4 shrink-0" strokeWidth={2.75} />
                    {palavra}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </section>
  );
}
