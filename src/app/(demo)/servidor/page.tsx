import type { Metadata } from "next";
import { Suspense } from "react";
import { Carregando } from "./carregando";
import { Servidor } from "./servidor";

export const metadata: Metadata = { title: "Servidor | SIB", description: "Cadastre alunos, bloqueie, libere e emita cartões." };

export default function Pagina() {
  return (
    <Suspense fallback={<Carregando />}>
      <Servidor />
    </Suspense>
  );
}
