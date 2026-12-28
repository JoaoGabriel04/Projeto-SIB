"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Cartao } from "@/components/cartao";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { sib } from "@/lib/armazem";
import { matrizQr } from "@/lib/qr";
import { esquemaCadastro, TURMAS, type Aluno, type DadosCadastro } from "@/lib/sib";

type Props = { aberto: boolean; mudar: (aberto: boolean) => void; matriculas: string[] };

/** The popup unmounts when closed, so every opening starts clean. */
export function Cadastro({ aberto, mudar, matriculas }: Props) {
  return (
    <Dialog open={aberto} onOpenChange={mudar}>
      <DialogContent>
        <Passos matriculas={matriculas} />
      </DialogContent>
    </Dialog>
  );
}

function Passos({ matriculas }: { matriculas: string[] }) {
  const [novo, setNovo] = useState<Aluno | null>(null);
  const [outro, setOutro] = useState(false);

  if (!novo) return <Formulario matriculas={matriculas} salvo={setNovo} focar={outro} />;

  return (
    <>
      {/* Focus on the title, not on a button: a second Enter must not close the new card. */}
      <DialogTitle className="outline-none" tabIndex={-1} ref={(t) => t?.focus()}>Aluno cadastrado</DialogTitle>
      <DialogDescription>O cartão está ativo. Na demonstração, ele só existe neste aparelho.</DialogDescription>
      <div className="mx-auto w-full rounded-3xl bg-menta p-4 [@media(max-height:500px)]:max-w-72">
        <Cartao nome={novo.nome} detalhe={`${novo.turma}, ${novo.matricula}`} codigo={novo.codigo} qr={matrizQr(novo.codigo)} />
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={() => { setOutro(true); setNovo(null); }}>Cadastrar outro</Button>
        <DialogClose render={<Button />}>Concluir</DialogClose>
      </DialogFooter>
    </>
  );
}

// focar: on opening the dialog focuses the name by itself; autoFocus there would break the focus return.
function Formulario({ matriculas, salvo, focar }: { matriculas: string[]; salvo: (aluno: Aluno) => void; focar: boolean }) {
  const enviado = useRef(false);
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(esquemaCadastro(matriculas)), mode: "onTouched" });

  function salvar(dados: DadosCadastro) {
    // A second Enter can arrive before the form leaves the screen.
    if (enviado.current) return;
    enviado.current = true;
    salvo(sib.cadastrar(dados));
  }

  const ligar = (campo: keyof DadosCadastro) => ({ id: campo, "aria-invalid": Boolean(errors[campo]), "aria-describedby": errors[campo] ? `${campo}-erro` : undefined });
  const erro = (campo: keyof DadosCadastro) =>
    errors[campo] && <p id={`${campo}-erro`} className="mt-1.5 font-semibold text-vermelho">{errors[campo].message}</p>;

  return (
    <>
      <DialogTitle>Cadastrar aluno</DialogTitle>
      <DialogDescription>Use dados inventados: isto é uma demonstração.</DialogDescription>
      <form noValidate onSubmit={(e) => handleSubmit(salvar)(e)} className="grid gap-4">
        <div>
          <label htmlFor="nome" className="mb-1.5 block font-semibold">Nome completo</label>
          <Input autoFocus={focar} autoComplete="off" autoCapitalize="words" {...ligar("nome")} {...register("nome")} />
          {erro("nome")}
        </div>
        <div>
          <label htmlFor="matricula" className="mb-1.5 block font-semibold">Matrícula</label>
          <Input autoComplete="off" autoCapitalize="characters" spellCheck={false} {...ligar("matricula")} {...register("matricula")} />
          {erro("matricula")}
        </div>
        <div>
          <label htmlFor="turma" className="mb-1.5 block font-semibold">Turma</label>
          <select {...ligar("turma")} {...register("turma")} className="h-12 w-full cursor-pointer rounded-xl border-2 border-tinta bg-white px-3 text-base aria-invalid:border-vermelho">
            <option value="">Escolha a turma</option>
            {TURMAS.map((t) => <option key={t}>{t}</option>)}
          </select>
          {erro("turma")}
        </div>
        <DialogFooter className="mt-2">
          <DialogClose render={<Button variant="outline" />}>Cancelar</DialogClose>
          <Button type="submit">Cadastrar</Button>
        </DialogFooter>
      </form>
    </>
  );
}
