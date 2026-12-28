"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useRef, useState, type FormEvent } from "react";
import { codigoDeExemplo, NOME_EXEMPLO, NOME_MAXIMO } from "@/lib/cartao-exemplo";
import { Cartao } from "./cartao";
import { Leitor, type EstadoLeitor } from "./leitor";

gsap.registerPlugin(useGSAP, Draggable);

const DESTINO = "como-funciona";
const calmo = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Abertura({ qrInicial }: { qrInicial: boolean[][] }) {
  const secao = useRef<HTMLElement>(null);
  const cartao = useRef<HTMLDivElement>(null);
  const leitor = useRef<HTMLDivElement>(null);
  const passando = useRef(false);
  const sequencia = useRef<gsap.core.Animation>(null);
  const [nome, setNome] = useState("");
  const [qr, setQr] = useState(qrInicial);
  const [estado, setEstado] = useState<EstadoLeitor>("espera");
  const noCartao = nome.trim() || NOME_EXEMPLO;

  /** How far the card travels until half of it is inside the reader. */
  const percurso = () => {
    const c = cartao.current!, atual = Number(gsap.getProperty(c, "x"));
    return leitor.current!.getBoundingClientRect().left - (c.getBoundingClientRect().left - atual) - c.offsetWidth / 2;
  };

  // The modules of the new QR pop into place
  useGSAP(() => {
    if (qr === qrInicial || calmo()) return;
    gsap.from("[data-modulo]", { scale: 0, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(2)", stagger: { amount: 0.25, from: "random" } });
  }, { scope: cartao, dependencies: [qr] });

  async function trocarNome(valor: string) {
    setNome(valor);
    const { matrizQr } = await import("@/lib/qr");
    setQr(matrizQr(codigoDeExemplo(valor.trim() || NOME_EXEMPLO)));
  }

  const terminar = () => {
    passando.current = false;
    setEstado("espera");
    gsap.set(cartao.current, { x: 0 });
  };

  /** Cuts the opening in two leaves, puts the next section behind them and opens. */
  const abrirCatraca = () => {
    const origem = secao.current!, destino = document.getElementById(DESTINO)!, r = origem.getBoundingClientRect();
    if (r.bottom < innerHeight * 0.3) return terminar(); // already scrolled away: do not pull the page back
    const folhas = calmo() ? [] : ["left", "right"].map((lado) => {
      const folha = document.createElement("div"), copia = origem.cloneNode(true) as HTMLElement;
      folha.className = "folha";
      folha.style.setProperty(lado, "0");
      folha.inert = true;
      copia.querySelectorAll("[id]").forEach((e) => e.removeAttribute("id"));
      copia.querySelector("input")!.value = origem.querySelector("input")!.value;
      Object.assign(copia.style, { [lado]: "0", top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
      folha.append(copia);
      document.body.append(folha);
      return folha;
    });
    destino.scrollIntoView({ behavior: "instant" });
    destino.focus({ preventScroll: true });
    terminar();
    if (folhas.length) gsap.to(folhas, { xPercent: (i) => (i ? 100 : -100), duration: 0.95, ease: "power3.inOut", onComplete: () => folhas.forEach((f) => f.remove()) });
  };

  const passar = () => {
    if (passando.current) return;
    passando.current = true;
    if (calmo()) {
      setEstado("liberado");
      sequencia.current = gsap.delayedCall(0.8, abrirCatraca);
      return;
    }
    sequencia.current = gsap.timeline()
      .to(cartao.current, { x: percurso(), duration: 0.4, ease: "power2.inOut" })
      .call(() => setEstado("lendo"), [], 0.25)
      .call(() => setEstado("liberado"), [], 0.65)
      .call(abrirCatraca, [], 1.15);
  };

  useGSAP(() => {
    const [arrasto] = Draggable.create(cartao.current, {
      zIndexBoost: false, // the card must stay behind the reader
      type: "x", // vertical swipes on the card keep scrolling the page
      cursor: "grab",
      activeCursor: "grabbing",
      onPress() { this.applyBounds({ minX: 0, maxX: percurso() }); },
      onRelease() {
        if (passando.current) return;
        if (this.x > percurso() * 0.6) passar();
        else gsap.to(cartao.current, { x: 0, duration: 0.5, ease: "back.out(1.6)" });
      },
    });
    return () => { arrasto.kill(); sequencia.current?.kill(); document.querySelectorAll(".folha").forEach((f) => f.remove()); };
  }, { scope: secao });

  function enviar(e: FormEvent) {
    e.preventDefault();
    (document.activeElement as HTMLElement | null)?.blur(); // closes the phone keyboard before measuring
    passar();
  }

  return (
    <section ref={secao} aria-labelledby="titulo-abertura" className="relative isolate flex min-h-svh flex-col overflow-clip bg-menta pt-20 lg:pt-24">
      <div className="grid flex-1 largo:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col justify-center px-5 pb-6 lg:pb-24 largo:pl-[6vw]">
          <h1 id="titulo-abertura" className="font-titulo text-[clamp(2rem,4.7vw,4.6rem)] leading-[1.08] tracking-tight text-balance">Passe o cartão e entre</h1>
          <p className="mt-4 max-w-[26rem] text-lg leading-normal lg:mt-6 lg:text-xl">O SIB identifica cada aluno na porta da escola com um cartão de QR Code. Escreva seu nome e experimente.</p>
          <form onSubmit={enviar} className="mt-5 max-w-[26rem] lg:mt-8">
            <label htmlFor="nome" className="block font-semibold">Seu nome</label>
            <div className="mt-2 flex gap-2 max-[359px]:flex-col">
              <input id="nome" value={nome} onChange={(e) => trocarNome(e.target.value)} maxLength={NOME_MAXIMO} placeholder={`Ex.: ${NOME_EXEMPLO}`} autoComplete="given-name" enterKeyHint="go"
                className="h-13 w-full min-w-0 rounded-xl border-2 border-tinta bg-white px-4 text-lg placeholder:text-tinta-suave" />
              <button className="h-13 shrink-0 rounded-xl bg-tinta px-5 text-lg font-semibold text-white transition-transform duration-150 active:scale-97">Passar cartão</button>
            </div>
          </form>
        </div>
        <div className="palco relative min-h-[17rem]">
          <div ref={cartao} className="absolute top-[12%] left-5 w-(--cartao) largo:top-1/2 largo:left-[2vw] largo:-mt-[calc(var(--cartao)*0.42)]">
            <Cartao nome={noCartao} detalhe="Turma de exemplo" codigo={codigoDeExemplo(noCartao)} qr={qr} />
          </div>
          <Leitor ref={leitor} estado={estado} />
        </div>
      </div>
    </section>
  );
}
