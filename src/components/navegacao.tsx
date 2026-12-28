"use client";

import { ClipboardList, IdCard, RotateCcw, ScanLine } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { sib } from "@/lib/armazem";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { Button } from "./ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogTitle, DialogTrigger } from "./ui/dialog";

const AREAS = [
  { href: "/aluno", nome: "Aluno", Icone: IdCard },
  { href: "/portaria", nome: "Portaria", Icone: ScanLine },
  { href: "/servidor", nome: "Servidor", Icone: ClipboardList },
];

function Recomecar({ className }: { className?: string }) {
  const [aberto, setAberto] = useState(false);
  return (
    <Dialog open={aberto} onOpenChange={setAberto}>
      <DialogTrigger render={<button className={cn("flex min-h-11 cursor-pointer items-center gap-2 rounded-xl px-3 text-left font-semibold hover:bg-white/10", className)} />}>
        <RotateCcw aria-hidden className="size-5 shrink-0" /> Recomeçar
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Recomeçar a demonstração?</DialogTitle>
        <DialogDescription>Os alunos que você cadastrou e as entradas registradas neste aparelho serão apagados. Os alunos de exemplo voltam ao início.</DialogDescription>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Manter meus dados</DialogClose>
          <Button variant="destructive" onClick={() => { sib.recomecar(); setAberto(false); toast("Demonstração reiniciada"); }}>Apagar e recomeçar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** Side rail on wide screens; top bar plus bottom tabs on phones. */
export function Navegacao() {
  const caminho = usePathname();
  return (
    <header className="bg-tinta text-white [--color-ring:white] [&_:focus-visible]:outline-menta max-md:pt-[env(safe-area-inset-top)] md:sticky md:top-0 md:flex md:h-dvh md:w-60 md:shrink-0 md:flex-col md:overflow-y-auto md:p-5">
      <div className="flex h-16 items-center justify-between px-5 md:h-auto md:px-0">
        <Link href="/" prefetch={false} aria-label="SIB, página inicial" className="rounded-lg"><Logo className="size-10 text-menta md:size-14" /></Link>
        <Recomecar className="md:hidden" />
      </div>
      <nav aria-label="Áreas" className="max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-40 max-md:bg-tinta max-md:pb-[env(safe-area-inset-bottom)] md:mt-10 [@media(max-height:500px)]:md:mt-4">
        <ul className="flex max-md:justify-around md:flex-col md:gap-2">
          {AREAS.map(({ href, nome, Icone }) => (
            <li key={href} className="max-md:flex-1">
              <Link href={href} aria-current={caminho === href ? "page" : undefined}
                className="flex items-center rounded-xl font-semibold transition-colors duration-150 max-md:h-18 max-md:flex-col max-md:justify-center max-md:gap-1 max-md:text-sm md:h-13 md:gap-3 md:px-3 md:text-lg hover:bg-white/10 aria-[current=page]:text-menta md:aria-[current=page]:bg-menta md:aria-[current=page]:text-tinta">
                <Icone aria-hidden className="size-6" /> {nome}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto max-md:hidden">
        <p className="px-3 pt-4 text-sm [@media(max-height:500px)]:hidden leading-normal text-white/75">Demonstração com alunos fictícios. Os dados ficam só neste aparelho.</p>
        <Recomecar className="mt-3 w-full" />
      </div>
    </header>
  );
}
