import Link from "next/link";
import { Abertura } from "@/components/abertura";
import { Logo } from "@/components/logo";
import { codigoDeExemplo, NOME_EXEMPLO } from "@/lib/cartao-exemplo";
import { matrizQr } from "@/lib/qr";

const PASSOS = [
  { titulo: "Você recebe o cartão", texto: "A secretaria cadastra o aluno e emite um cartão com um código só dele." },
  { titulo: "O leitor confere", texto: "Na entrada, a portaria lê o QR Code e o sistema consulta a situação na hora." },
  { titulo: "A catraca abre", texto: "Cartão ativo, entrada registrada. Cartão perdido ou bloqueado não passa." },
];

export default function Inicio() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-20 flex h-20 items-center justify-between px-5 largo:px-[6vw] lg:h-24">
        <Logo className="size-11 lg:size-13" />
        <nav aria-label="Principal" className="flex items-center gap-8 font-semibold">
          <a href="#como-funciona" className="hidden rounded-lg py-3 underline-offset-4 hover:underline largo:block">Como funciona</a>
          <Link href="/entrar" className="rounded-lg py-3 underline-offset-4 hover:underline">Experimentar</Link>
        </nav>
      </header>
      <main>
        <Abertura qrInicial={matrizQr(codigoDeExemplo(NOME_EXEMPLO))} />
        <section id="como-funciona" tabIndex={-1} aria-labelledby="titulo-como" className="min-h-svh bg-white px-5 py-20 outline-none largo:px-[6vw] lg:py-36">
          <h2 id="titulo-como" className="max-w-[16ch] font-titulo text-[clamp(1.75rem,3.6vw,3.4rem)] leading-[1.12] tracking-tight text-balance">Da secretaria à catraca em três passos</h2>
          <ol className="mt-12 grid gap-10 largo:grid-cols-3 lg:mt-20">
            {PASSOS.map((p) => (
              <li key={p.titulo} className="border-t-4 border-menta pt-5">
                <h3 className="text-2xl font-bold">{p.titulo}</h3>
                <p className="mt-2 max-w-[34ch] text-lg leading-normal text-tinta-suave">{p.texto}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <footer className="bg-tinta px-5 py-10 text-white largo:px-[6vw]">
        <p>Projeto estudantil de 2022, refeito em 2026. Não é um sistema oficial do IFMA.</p>
      </footer>
    </>
  );
}
