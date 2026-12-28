"use client";

import { Search, UserPlus, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Selo } from "@/components/selo";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { sib, useSib } from "@/lib/armazem";
import type { Aluno, Situacao } from "@/lib/sib";
import { cn } from "@/lib/utils";
import { Cadastro } from "./cadastro";
import { Carregando } from "./carregando";
import { buscar, lerSituacao } from "./filtro";

const FILTROS: { valor: Situacao | null; nome: string; marca: string }[] = [
  { valor: null, nome: "Todos", marca: "bg-folha" },
  { valor: "ativo", nome: "Ativos", marca: "bg-menta" },
  { valor: "bloqueado", nome: "Bloqueados", marca: "bg-vermelho" },
  { valor: "perdido", nome: "Perdidos", marca: "bg-amarelo" },
];

/** The address is the state of the filters; replaceState adds no history entry and does not scroll. */
function escrever(campos: Record<string, string>) {
  const url = new URL(window.location.href);
  for (const [chave, valor] of Object.entries(campos)) {
    if (valor) url.searchParams.set(chave, valor);
    else url.searchParams.delete(chave);
  }
  window.history.replaceState(null, "", url);
}

export function Servidor() {
  const estado = useSib();
  const params = useSearchParams();
  const busca = params.get("busca") ?? "";
  const situacao = lerSituacao(params.get("situacao"));
  const campo = useRef<HTMLInputElement>(null);
  const resumo = useRef<HTMLParagraphElement>(null);
  const [cadastrando, setCadastrando] = useState(false);
  const [novoPara, setNovoPara] = useState<Aluno | null>(null);
  const [confirmando, setConfirmando] = useState(false);
  const pronto = estado !== null;

  // The field is uncontrolled so typing never loses letters; this only follows changes made outside it.
  useEffect(() => {
    const c = campo.current;
    if (c && c !== document.activeElement && c.value !== busca) c.value = busca;
  }, [busca, pronto]);

  if (!estado) return <Carregando />;

  const achados = buscar(estado.alunos, busca);
  const lista = situacao ? achados.filter((a) => a.situacao === situacao) : achados;

  function alternar(a: Aluno) {
    const nova: Situacao = a.situacao === "ativo" ? "bloqueado" : "ativo";
    sib.mudarSituacao(a.id, nova);
    // The row leaves a filtered list together with the focused button.
    if (situacao) resumo.current?.focus();
    toast(`${a.nome}: cartão ${nova === "ativo" ? "liberado" : "bloqueado"}`, {
      id: `aluno-${a.id}`,
      action: {
        label: "Desfazer",
        onClick: () => {
          sib.mudarSituacao(a.id, a.situacao);
          resumo.current?.focus();
          toast(`${a.nome}: voltou a ficar ${a.situacao}`, { id: `desfeito-${a.id}` });
        },
      },
    });
  }

  function emitir() {
    if (!novoPara) return;
    sib.emitirCartao(novoPara.id);
    setConfirmando(false);
    // An older "undo" would act on the new card.
    toast.dismiss(`aluno-${novoPara.id}`);
    toast(`${novoPara.nome}: cartão novo emitido`, { id: `novo-${novoPara.id}` });
  }

  function limpar() {
    if (campo.current) campo.current.value = "";
    escrever({ busca: "", situacao: "" });
    campo.current?.focus();
  }

  const acoes = (a: Aluno) => (
    <>
      <Button variant={a.situacao === "ativo" ? "outline" : "secondary"} size="sm" className="@2xl:w-28" aria-label={`${a.situacao === "ativo" ? "Bloquear" : "Liberar"} ${a.nome}`} onClick={() => alternar(a)}>
        {a.situacao === "ativo" ? "Bloquear" : "Liberar"}
      </Button>
      <Button variant="ghost" size="sm" className="@max-2xl:bg-menta-clara" aria-label={`Novo cartão para ${a.nome}`} onClick={() => { setNovoPara(a); setConfirmando(true); }}>
        Novo cartão
      </Button>
    </>
  );

  return (
    <div className="@container">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-titulo text-3xl md:text-4xl">Alunos</h1>
        <Button variant="secondary" onClick={() => setCadastrando(true)}>
          <UserPlus aria-hidden /> Cadastrar aluno
        </Button>
      </div>

      <search className="mt-6 block">
        <label htmlFor="busca" className="font-semibold">Buscar por nome, matrícula ou código</label>
        <div className="relative mt-2">
          <Search aria-hidden className="pointer-events-none absolute top-3.5 left-4 size-5 text-tinta-suave" />
          <Input ref={campo} id="busca" type="search" enterKeyHint="search" autoComplete="off" spellCheck={false} defaultValue={busca} onChange={(e) => escrever({ busca: e.target.value })} className="pr-14 pl-12 [&::-webkit-search-cancel-button]:hidden" />
          {busca && (
            <Button variant="ghost" size="icon" className="absolute top-0.5 right-0.5" aria-label="Apagar o texto da busca" onClick={() => { if (campo.current) campo.current.value = ""; escrever({ busca: "" }); campo.current?.focus(); }}>
              <X aria-hidden />
            </Button>
          )}
        </div>

        <div role="group" aria-label="Filtrar por situação" className="mt-4 grid grid-cols-2 gap-1 rounded-3xl bg-menta-clara p-2 @xl:grid-cols-4">
          {FILTROS.map(({ valor, nome, marca }) => {
            const escolhido = situacao === valor;
            return (
              <button key={nome} type="button" aria-pressed={escolhido} onClick={() => escrever({ situacao: valor ?? "" })}
                className={cn("flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl px-4 py-2 text-left transition-colors duration-150", escolhido ? "bg-tinta text-white" : "hover:bg-white")}>
                <span aria-hidden className={cn("size-4 shrink-0 rounded-[22%]", marca, escolhido && valor === null && "bg-white")} />
                <span className="flex min-w-0 flex-col @3xl:flex-row-reverse @3xl:items-baseline @3xl:justify-end @3xl:gap-2">
                  <span className="font-titulo text-2xl leading-tight tabular-nums">{valor ? achados.filter((a) => a.situacao === valor).length : achados.length}</span>
                  <span className="leading-tight font-semibold">{nome}</span>
                </span>
              </button>
            );
          })}
        </div>
      </search>

      <p ref={resumo} tabIndex={-1} role="status" className="mt-6 rounded-lg text-tinta-suave">
        {lista.length === 1 ? "1 aluno na lista" : `${lista.length} alunos na lista`}
      </p>

      {lista.length === 0 ? (
        <div className="mt-3 rounded-3xl bg-menta-clara px-5 py-12 text-center">
          <p className="font-titulo text-xl leading-snug wrap-anywhere">
            {busca.trim() ? `Nada encontrado para “${busca.trim()}”` : "Nenhum aluno nesta situação"}
          </p>
          <p className="mt-2 text-tinta-suave">
            {situacao ? `O filtro está em “${FILTROS.find((f) => f.valor === situacao)?.nome}”.` : "Confira o nome, a matrícula ou o código."}
          </p>
          <Button className="mt-6" onClick={limpar}>Limpar busca</Button>
        </div>
      ) : (
        <>
          <ul className="mt-3 divide-y-2 divide-menta-clara border-y-2 border-menta-clara @2xl:hidden">
            {lista.map((a) => (
              <li key={a.id} className="py-5">
                <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                  <h2 className="min-w-0 flex-1 basis-40 text-lg leading-snug font-semibold wrap-anywhere">{a.nome}</h2>
                  <Selo situacao={a.situacao} />
                </div>
                <p className="mt-1 text-tinta-suave">{a.turma}, matrícula {a.matricula}</p>
                <p className="text-tinta-suave">{a.codigo}</p>
                <div className="mt-3 grid grid-cols-2 gap-3">{acoes(a)}</div>
              </li>
            ))}
          </ul>

          <table className="mt-3 hidden w-full border-collapse text-left @2xl:table">
            <caption className="sr-only">Alunos cadastrados</caption>
            <thead>
              <tr className="bg-menta-clara [&>th]:px-3 [&>th]:py-3 [&>th]:font-semibold [&>th:first-child]:rounded-l-xl [&>th:first-child]:pl-4 [&>th:last-child]:rounded-r-xl">
                <th scope="col">Aluno</th>
                <th scope="col">Turma</th>
                <th scope="col">Situação</th>
                <th scope="col" className="text-right"><span className="pr-3">Ações</span></th>
              </tr>
            </thead>
            <tbody>
              {lista.map((a) => (
                <tr key={a.id} className="border-b-2 border-menta-clara [&>*]:px-3 [&>*]:py-4">
                  <th scope="row" className="w-full max-w-0 pl-4! font-normal">
                    <span className="block text-lg leading-snug font-semibold wrap-anywhere">{a.nome}</span>
                    <span className="block text-sm text-tinta-suave wrap-anywhere">Matrícula {a.matricula}</span>
                    <span className="block text-sm text-tinta-suave wrap-anywhere">{a.codigo}</span>
                  </th>
                  <td className="whitespace-nowrap">{a.turma}</td>
                  <td><Selo situacao={a.situacao} /></td>
                  <td><div className="flex justify-end gap-1">{acoes(a)}</div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      <Cadastro aberto={cadastrando} mudar={setCadastrando} matriculas={estado.alunos.map((a) => a.matricula)} />

      <Dialog open={confirmando} onOpenChange={setConfirmando}>
        <DialogContent>
          <DialogTitle>Emitir novo cartão?</DialogTitle>
          <DialogDescription className="wrap-anywhere">
            O cartão atual de {novoPara?.nome}, {novoPara?.codigo}, deixa de funcionar para sempre. Não dá para desfazer. O cartão novo já vem ativo.
          </DialogDescription>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Manter o atual</DialogClose>
            <Button onClick={emitir}>Emitir novo cartão</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
