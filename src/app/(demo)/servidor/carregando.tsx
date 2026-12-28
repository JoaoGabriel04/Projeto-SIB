import { Esqueleto } from "@/components/esqueleto";

export function Carregando() {
  return (
    <div className="@container">
      <h1 className="font-titulo text-3xl md:text-4xl">Alunos</h1>
      <p className="sr-only" role="status">Carregando os alunos</p>
      <Esqueleto className="mt-6 h-12" />
      <Esqueleto className="mt-4 h-44 @xl:h-24" />
      <Esqueleto className="mt-6 h-96" />
    </div>
  );
}
