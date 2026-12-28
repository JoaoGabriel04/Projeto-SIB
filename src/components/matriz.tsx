import { cn } from "@/lib/utils";

/** 5x5 signs made of the same squares as the logo and the QR. */
export const SINAIS = {
  seta: ["00100", "00010", "11111", "00010", "00100"],
  pontos: ["00000", "00000", "10101", "00000", "00000"],
  certo: ["00000", "00001", "10010", "01100", "00000"],
  xis: ["10001", "01010", "00100", "01010", "10001"],
  alerta: ["00100", "00100", "00100", "00000", "00100"],
  duvida: ["01110", "00001", "00110", "00000", "00100"],
} as const;

type Props = { sinal: keyof typeof SINAIS; cor: string; apagado?: string; className?: string };

export function Matriz({ sinal, cor, apagado = "bg-white/10", className }: Props) {
  return (
    <div aria-hidden className={cn("grid aspect-square grid-cols-5 gap-[6%]", className)}>
      {SINAIS[sinal].join("").split("").map((c, i) => (
        <span key={i} className={cn("aspect-square rounded-[22%] transition-colors duration-150", c === "1" ? cor : apagado)} />
      ))}
    </div>
  );
}
