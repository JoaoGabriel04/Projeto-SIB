import type { Metadata } from "next";
import { Portaria } from "./portaria";

export const metadata: Metadata = { title: "Portaria | SIB", description: "Leia cartões do SIB pela câmera ou pelo código e veja na hora quem pode entrar." };

export default function PaginaPortaria() {
  return <Portaria />;
}
