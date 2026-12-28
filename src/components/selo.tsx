import { Ban, Check, TriangleAlert } from "lucide-react";
import type { Situacao } from "@/lib/sib";
import { cn } from "@/lib/utils";

const TIPOS = {
  ativo: { palavra: "Ativo", cor: "bg-menta text-tinta", Icone: Check },
  bloqueado: { palavra: "Bloqueado", cor: "bg-vermelho text-white", Icone: Ban },
  perdido: { palavra: "Perdido", cor: "bg-amarelo text-tinta", Icone: TriangleAlert },
} as const;

export function Selo({ situacao, className }: { situacao: Situacao; className?: string }) {
  const { palavra, cor, Icone } = TIPOS[situacao];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-sm font-semibold", cor, className)}>
      <Icone aria-hidden className="size-4" strokeWidth={2.75} />
      {palavra}
    </span>
  );
}
