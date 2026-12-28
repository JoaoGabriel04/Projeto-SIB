import type { Metadata } from "next";
import { Experimentar, PaginaTexto } from "@/components/site";

export const metadata: Metadata = { title: "Sobre | SIB", description: "A história do SIB: trabalho de escola em 2022, refeito em 2026." };

const FERRAMENTAS = [
  ["Next.js, React e TypeScript", "a estrutura e as telas"],
  ["Tailwind CSS e shadcn/ui", "o visual e os componentes"],
  ["GSAP", "o cartão e a catraca da abertura"],
  ["React Hook Form e Zod", "o cadastro e as regras dos campos"],
  ["qrcode e barcode-detector", "criar e ler o QR Code"],
  ["Vitest e Playwright", "os testes"],
];

const h2 = "font-titulo text-2xl leading-tight lg:text-3xl";
const bloco = "grid gap-5 border-t-2 border-tinta pt-8 lg:grid-cols-[1fr_2fr] lg:gap-16";

export default function Sobre() {
  return (
    <PaginaTexto titulo="Um trabalho de escola que ganhou outra chance" resumo="SIB é a sigla de Sistema de Identificação Barramétrica. A ideia: cada aluno entra na escola com um cartão de QR Code.">
      <div className="grid gap-14 text-lg leading-relaxed lg:gap-20">
        <section className={bloco}>
          <h2 className={h2}>2022</h2>
          <div className="grid max-w-[62ch] gap-4">
            <p>O projeto foi feito por estudantes do IFMA entre 24 de outubro e 29 de novembro. Tinha 18 páginas, três tipos de cartão e uma logo de quadradinhos que continua aqui.</p>
            <p>Era uma primeira versão, com cara de sistema: o login não protegia nada, e o cartão dizia sozinho se o aluno podia entrar.</p>
          </div>
        </section>
        <section className={bloco}>
          <h2 className={h2}>2026</h2>
          <div className="grid max-w-[62ch] gap-4">
            <p>Tudo foi refeito. O cadastro cria um cartão de verdade, a portaria lê pela câmera, e um cartão bloqueado para na hora.</p>
            <p>Continua sendo uma demonstração: os alunos são fictícios, e os dados ficam só no navegador. Para uma escola usar, ainda faltariam login seguro, banco de dados e os cuidados que a lei pede com dados de alunos.</p>
          </div>
        </section>
        <section className={bloco}>
          <h2 className={h2}>Quem fez</h2>
          <p className="max-w-[62ch]">João Gabriel Castro Silva, com cinco colegas de turma na versão de 2022.</p>
        </section>
        <section className={bloco}>
          <h2 className={h2}>Feito com</h2>
          <dl className="grid max-w-[62ch] gap-3">
            {FERRAMENTAS.map(([nome, uso]) => (
              <div key={nome} className="sm:grid sm:grid-cols-2 sm:gap-6"><dt className="font-semibold">{nome}</dt><dd className="text-tinta-suave">{uso}</dd></div>
            ))}
          </dl>
        </section>
        <div><Experimentar /></div>
      </div>
    </PaginaTexto>
  );
}
