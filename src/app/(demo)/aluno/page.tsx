import type { Metadata } from "next";
import { Aluno } from "./aluno";

export const metadata: Metadata = { title: "Aluno | SIB" };

export default function PaginaAluno() {
  return <Aluno />;
}
