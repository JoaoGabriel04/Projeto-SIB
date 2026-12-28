import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "./logo";
import { buttonVariants } from "./ui/button";

const elo = "rounded-lg py-3 underline-offset-4 hover:underline";

export function Topo() {
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex h-20 items-center justify-between px-5 largo:px-[6vw] lg:h-24">
      <Link href="/" aria-label="SIB, página inicial" className="rounded-lg"><Logo className="size-11 lg:size-13" /></Link>
      <nav aria-label="Principal" className="flex items-center gap-8 font-semibold">
        <Link href="/#como-funciona" className={`${elo} max-md:hidden`}>Como funciona</Link>
        <Link href="/ajuda" className={`${elo} max-md:hidden`}>Ajuda</Link>
        <Link href="/sobre" className={`${elo} max-md:hidden`}>Sobre</Link>
        <Link href="/entrar" className={elo}>Experimentar</Link>
      </nav>
    </header>
  );
}

export function Rodape() {
  return (
    <footer className="bg-tinta px-5 pt-12 pb-[calc(3rem+env(safe-area-inset-bottom))] text-white [&_:focus-visible]:outline-menta largo:px-[6vw]">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Logo className="size-14 text-menta" />
        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap gap-x-8 font-semibold">
            {[["/entrar", "Experimentar"], ["/ajuda", "Ajuda"], ["/sobre", "Sobre"]].map(([href, nome]) => (
              <li key={href}><Link href={href} className={`${elo} block`}>{nome}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mt-8 max-w-[60ch] text-white/80">Projeto estudantil de 2022, refeito em 2026. Não é um sistema oficial do IFMA.</p>
    </footer>
  );
}

/** Green heading band plus white body, for the text pages. */
export function PaginaTexto({ titulo, resumo, children }: { titulo: string; resumo: string; children: ReactNode }) {
  return (
    <>
      <Topo />
      <main>
        <div className="bg-menta px-5 pt-32 pb-12 largo:px-[6vw] lg:pt-44 lg:pb-20">
          <h1 className="max-w-[18ch] font-titulo text-[clamp(2rem,4.7vw,4.2rem)] leading-[1.08] tracking-tight text-balance">{titulo}</h1>
          <p className="mt-5 max-w-[52ch] text-lg leading-normal lg:text-xl">{resumo}</p>
        </div>
        <div className="px-5 py-14 largo:px-[6vw] lg:py-24">{children}</div>
      </main>
      <Rodape />
    </>
  );
}

export const Experimentar = ({ children = "Experimentar o SIB" }: { children?: ReactNode }) => (
  <Link href="/entrar" className={buttonVariants({ className: "h-14 px-7 text-lg" })}>{children}</Link>
);
