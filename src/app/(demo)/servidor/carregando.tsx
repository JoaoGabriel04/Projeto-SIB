import { Esqueleto } from "@/components/esqueleto";
import { cn } from "@/lib/utils";
import { FILTROS } from "./filtro";

/** Same places and words as the real screen, so the page reads at once and nothing jumps when the data arrives. */
export function Carregando() {
  return (
    <div className="@container">
      <h1 className="flex min-h-12 items-center font-titulo text-3xl md:text-4xl">Alunos</h1>
      <p className="sr-only" role="status">Carregando os alunos</p>
      <div aria-hidden>
        <p className="mt-6 font-semibold">Buscar por nome, matrícula ou código</p>
        <div className="mt-2 h-12 rounded-xl border-2 border-tinta" />
        <div className="mt-4 grid grid-cols-2 gap-1 rounded-3xl bg-menta-clara p-2 @xl:grid-cols-4">
          {FILTROS.map(({ nome, marca }) => (
            <div key={nome} className="flex min-h-14 items-center gap-3 px-4 py-2">
              <span className={cn("size-4 shrink-0 rounded-[22%]", marca)} />
              <span className="flex min-w-0 flex-col @3xl:flex-row-reverse @3xl:items-baseline @3xl:justify-end @3xl:gap-2">
                <span className="font-titulo text-2xl leading-tight">–</span>
                <span className="leading-tight font-semibold">{nome}</span>
              </span>
            </div>
          ))}
        </div>
        <Esqueleto className="mt-6 h-96" />
      </div>
    </div>
  );
}
