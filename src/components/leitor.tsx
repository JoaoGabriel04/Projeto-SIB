import type { Ref } from "react";
import { Matriz } from "./matriz";

export type EstadoLeitor = "espera" | "lendo" | "liberado";

const TELA = {
  espera: { palavra: "Aproxime", cor: "bg-amarelo", sinal: "seta" },
  lendo: { palavra: "Lendo", cor: "bg-white", sinal: "pontos" },
  liberado: { palavra: "Liberado", cor: "bg-menta", sinal: "certo" },
} as const;

/** The gate post: the card slides behind its front edge. */
export function Leitor({ estado, ref }: { estado: EstadoLeitor; ref: Ref<HTMLDivElement> }) {
  const { palavra, cor, sinal } = TELA[estado];
  return (
    <div ref={ref} className="absolute top-0 right-0 bottom-0 z-10 w-[23vw] rounded-tl-3xl bg-tinta text-white largo:right-[5vw] largo:w-[clamp(110px,14vw,220px)] largo:rounded-tr-3xl">
      <div aria-hidden className={`absolute inset-y-8 left-2 w-1.5 rounded-full transition-colors duration-150 ${cor} largo:left-3 largo:w-2`} />
      <div className="absolute inset-x-0 top-[26%] flex flex-col items-center gap-4 pl-3 largo:top-[30%]">
        <Matriz sinal={sinal} cor={cor} className="w-[46%]" />
        <p role="status" className="text-[min(0.95rem,3.7vw)] font-semibold lg:text-xl">{palavra}</p>
      </div>
    </div>
  );
}
