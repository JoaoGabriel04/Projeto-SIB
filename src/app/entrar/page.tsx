import { ArrowRight, ClipboardList, IdCard, ScanLine } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/logo";

export const metadata: Metadata = { title: "Experimentar | SIB", description: "Escolha entre aluno, portaria e servidor para testar o SIB com dados fictícios." };

const PERFIS = [
  { href: "/aluno", nome: "Aluno", texto: "Mostre o cartão na entrada, veja suas entradas e avise se perdeu.", Icone: IdCard, cor: "bg-white text-tinta" },
  { href: "/portaria", nome: "Portaria", texto: "Leia cartões pela câmera e veja na hora quem pode entrar.", Icone: ScanLine, cor: "bg-tinta text-white" },
  { href: "/servidor", nome: "Servidor", texto: "Cadastre alunos, bloqueie, libere e emita cartões.", Icone: ClipboardList, cor: "bg-amarelo text-tinta" },
];

export default function Entrar() {
  return (
    <main className="flex min-h-svh flex-col bg-menta px-5 pb-10 md:px-[6vw]">
      <Link href="/" aria-label="SIB, página inicial" className="mt-5 self-start rounded-lg"><Logo className="size-11 lg:size-13" /></Link>
      <div className="my-auto pt-10">
        <h1 className="font-titulo text-[clamp(1.9rem,4vw,3.8rem)] leading-[1.1] tracking-tight text-balance">Quem é você hoje?</h1>
        <p className="mt-4 max-w-[46ch] text-lg leading-normal">Isto é uma demonstração: não há senha, os alunos são fictícios e tudo fica só neste aparelho. Dá para trocar de área quando quiser.</p>
        {/* The three card types of the 2022 project: white, black and yellow */}
        <ul className="mt-9 grid gap-4 md:grid-cols-3 md:gap-6">
          {PERFIS.map(({ href, nome, texto, Icone, cor }) => (
            <li key={href}>
              <Link href={href} className={`group flex h-full min-h-40 flex-col rounded-3xl p-6 transition-transform duration-200 active:scale-98 md:min-h-64 md:p-8 md:hover:-translate-y-1.5 ${cor}`}>
                <span className="flex items-center justify-between"><Icone aria-hidden className="size-9 md:size-12" strokeWidth={1.75} /><ArrowRight aria-hidden className="size-7 transition-transform duration-200 group-hover:translate-x-1" /></span>
                <span className="mt-auto pt-6 font-titulo text-2xl md:text-3xl">{nome}</span>
                <span className="mt-2 text-lg leading-snug">{texto}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
