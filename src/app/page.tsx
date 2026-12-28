import { Check, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Abertura } from "@/components/abertura";
import { Cartao } from "@/components/cartao";
import { Matriz } from "@/components/matriz";
import { Qr } from "@/components/qr";
import { Experimentar, Rodape, Topo } from "@/components/site";
import telaAluno from "@/imagens/tela-aluno.webp";
import telaPortaria from "@/imagens/tela-portaria.webp";
import telaServidor from "@/imagens/tela-servidor.webp";
import { CODIGO_EXEMPLO as CODIGO } from "@/lib/cartao-exemplo";
import { matrizQr } from "@/lib/qr";

/** Same fields the 2022 cards carried, with an invented student. */
const TEXTO_2022 = "Ana Lima\nEX26001\n10000001\nLiberado";

const TELAS = [
  { href: "/aluno", nome: "Aluno", texto: "Abre o cartão em tela cheia, vê as próprias entradas e avisa se perdeu.", imagem: telaAluno, alt: "Tela do aluno com o cartão de Ana Lima pronto para entrar" },
  { href: "/portaria", nome: "Portaria", texto: "Lê o cartão pela câmera. A resposta é grande o bastante para ver de longe.", imagem: telaPortaria, alt: "Tela da portaria em verde com a palavra Liberado" },
  { href: "/servidor", nome: "Servidor", texto: "Cadastra alunos, encontra qualquer um em segundos, bloqueia e emite cartões.", imagem: telaServidor, alt: "Tela do servidor com a busca e a lista de alunos" },
];

const MUDANCAS = [
  { antes: "A senha ficava escrita na própria página", agora: "Demonstração aberta, que diz que não tem senha" },
  { antes: "Uma página copiada para cada aluno", agora: "Uma só tela, que serve para qualquer aluno" },
  { antes: "Códigos em sequência, fáceis de adivinhar", agora: "Código sorteado para cada cartão" },
  { antes: "O QR vinha de um serviço que saiu do ar", agora: "O QR nasce no próprio site" },
];

const titulo = "font-titulo text-[clamp(1.75rem,3.6vw,3.4rem)] leading-[1.12] tracking-tight text-balance";
const faixa = "px-5 py-20 largo:px-[6vw] lg:py-32";

export default function Inicio() {
  return (
    <>
      <Topo />
      <main>
        <Abertura qrInicial={matrizQr(CODIGO)} />

        <section id="como-funciona" tabIndex={-1} aria-labelledby="titulo-como" className={`bg-white outline-none ${faixa}`}>
          <h2 id="titulo-como" className={`max-w-[16ch] ${titulo}`}>Da secretaria à catraca em três passos</h2>
          <ol className="mt-10 grid overflow-hidden rounded-3xl md:grid-cols-3 lg:mt-16">
            <li className="flex flex-col gap-8 bg-menta-clara p-6 lg:p-10">
              <div className="flex h-36 items-center lg:h-52"><div className="w-full max-w-52 lg:max-w-72"><Cartao nome="Ana Lima" detalhe="3º Informática" codigo={CODIGO} qr={matrizQr(CODIGO)} /></div></div>
              <Passo titulo="Você recebe o cartão">A secretaria cadastra o aluno, e o cartão nasce com um código só dele.</Passo>
            </li>
            <li className="flex flex-col gap-8 bg-tinta p-6 text-white lg:p-10">
              <div className="flex h-36 items-center lg:h-52"><Matriz sinal="pontos" cor="bg-white" className="w-36 lg:w-48" /></div>
              <Passo titulo="O leitor confere">A portaria lê o QR Code e consulta a situação na hora.</Passo>
            </li>
            <li className="flex flex-col gap-8 bg-menta p-6 lg:p-10">
              <div className="flex h-36 items-center lg:h-52"><Matriz sinal="certo" cor="bg-tinta" apagado="bg-tinta/10" className="w-36 lg:w-48" /></div>
              <Passo titulo="A catraca abre">Cartão ativo entra e fica registrado. Perdido ou bloqueado não passa.</Passo>
            </li>
          </ol>
        </section>

        <section aria-labelledby="titulo-telas" className="overflow-hidden bg-tinta pt-20 text-white [&_:focus-visible]:outline-menta lg:pt-32">
          <div className="px-5 largo:px-[6vw]">
            <h2 id="titulo-telas" className={`max-w-[18ch] ${titulo}`}>Uma tela para cada lado da catraca</h2>
            <p className="mt-5 max-w-[48ch] text-lg leading-normal text-white/85">São telas reais do sistema. Toque em uma para usar.</p>
          </div>
          {/* Phones swipe sideways with the next screen peeking in; wide screens show the three */}
          <ul className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 [scrollbar-width:none] md:grid md:grid-cols-3 md:gap-8 md:overflow-visible largo:px-[6vw] lg:mt-16 lg:gap-14">
            {TELAS.map(({ href, nome, texto, imagem, alt }) => (
              <li key={href} className="flex w-[78vw] max-w-80 shrink-0 snap-center flex-col md:w-auto md:max-w-none">
                <Link href={href} className="group flex flex-1 flex-col rounded-t-3xl">
                  <span className="font-titulo text-2xl underline-offset-6 group-hover:underline">{nome}</span>
                  <span className="mt-2 mb-8 block text-lg leading-snug text-white/85">{texto}</span>
                  <span className="mt-auto block h-80 overflow-hidden rounded-t-[2rem] border-x-8 border-t-8 border-white/15 transition-transform duration-300 ease-out md:translate-y-3 md:group-hover:translate-y-0 lg:h-[28rem]">
                    <Image src={imagem} alt={alt} sizes="(min-width: 768px) 30vw, 78vw" className="w-full" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="titulo-seguranca" className={`bg-white ${faixa}`}>
          <h2 id="titulo-seguranca" className={`max-w-[20ch] ${titulo}`}>O cartão não decide mais quem entra</h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-normal text-tinta-suave lg:text-xl">Em 2022, o próprio QR dizia “Liberado”, e qualquer pessoa podia criar um igual. Agora ele leva só um código: quem responde é o sistema.</p>
          <div className="mt-12 grid items-stretch gap-6 md:grid-cols-[1fr_1.35fr] lg:mt-16 lg:gap-10">
            <Comparado ano="Em 2022" className="border-2 border-tinta" qr={<Qr qr={matrizQr(TEXTO_2022)} rotulo="Exemplo do QR de 2022, com dados inventados" className="w-28 shrink-0 text-tinta-suave lg:w-36" />}
              linhas={["Ana Lima", "EX26001", "10000001", "Liberado"]} nota="Nome e matrícula à vista de quem lesse." sinal={<X aria-hidden className="size-6 shrink-0" strokeWidth={3} />} />
            <Comparado ano="Agora" className="bg-menta" qr={<Qr qr={matrizQr(CODIGO)} rotulo="QR atual, só com o código do cartão" className="w-36 shrink-0 lg:w-52" />}
              linhas={[CODIGO]} nota="Bloqueou no sistema, parou na catraca. Cartão novo cancela o antigo." sinal={<Check aria-hidden className="size-6 shrink-0" strokeWidth={3} />} />
          </div>
        </section>

        <section aria-labelledby="titulo-historia" className={`bg-menta-clara ${faixa}`}>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
            <div>
              <h2 id="titulo-historia" className={`max-w-[14ch] ${titulo}`}>Quatro anos depois, a mesma ideia</h2>
              <p className="mt-5 max-w-[40ch] text-lg leading-normal text-tinta-suave">O SIB nasceu como trabalho de escola, entre outubro e novembro de 2022. A ideia era boa, mas o sistema só fingia funcionar.</p>
              <Link href="/sobre" className="mt-4 inline-block rounded-lg py-3 text-lg font-semibold underline underline-offset-4 hover:text-folha">Conheça a história</Link>
            </div>
            <table className="w-full border-collapse text-left text-lg leading-snug">
              <caption className="sr-only">O que mudou entre 2022 e 2026</caption>
              <thead><tr className="border-b-4 border-tinta align-bottom"><th scope="col" className="w-1/2 pr-4 pb-3 font-titulo text-xl font-semibold">2022</th><th scope="col" className="pb-3 pl-2 font-titulo text-xl font-semibold">2026</th></tr></thead>
              <tbody>
                {MUDANCAS.map(({ antes, agora }) => (
                  <tr key={antes} className="border-b-2 align-top"><td className="py-5 pr-4 text-tinta-suave">{antes}</td><td className="py-5 pl-2 font-semibold">{agora}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="titulo-fim" className="flex flex-col items-start justify-between gap-10 bg-amarelo px-5 py-20 largo:px-[6vw] md:flex-row md:items-end lg:py-28">
          <h2 id="titulo-fim" className="max-w-[12ch] font-titulo text-[clamp(2.2rem,6vw,6rem)] leading-[1.05] tracking-tight">Agora é a sua vez de passar</h2>
          <div>
            <Experimentar />
            <p className="mt-4 max-w-[34ch] text-lg">Sem senha e sem cadastro. Os alunos são fictícios.</p>
          </div>
        </section>
      </main>
      <Rodape />
    </>
  );
}

function Passo({ titulo, children }: { titulo: string; children: string }) {
  return (
    <div>
      <h3 className="font-titulo text-xl leading-tight lg:text-2xl">{titulo}</h3>
      <p className="mt-2 max-w-[32ch] text-lg leading-snug">{children}</p>
    </div>
  );
}

function Comparado({ ano, qr, linhas, nota, sinal, className }: { ano: string; qr: React.ReactNode; linhas: string[]; nota: string; sinal: React.ReactNode; className: string }) {
  return (
    <div className={`flex flex-col gap-8 rounded-3xl p-6 lg:p-10 ${className}`}>
      <h3 className="font-titulo text-2xl">{ano}</h3>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-6">
        {qr}
        <div>
          <p className="font-semibold">O que está no QR</p>
          <ul className="mt-2 font-titulo text-[clamp(1.05rem,1.7vw,1.5rem)] leading-relaxed">{linhas.map((l) => <li key={l}>{l}</li>)}</ul>
        </div>
      </div>
      <p className="mt-auto flex max-w-[44ch] items-start gap-2.5 text-lg leading-snug">{sinal}{nota}</p>
    </div>
  );
}
