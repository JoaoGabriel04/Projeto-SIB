import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { PaginaTexto } from "@/components/site";

export const metadata: Metadata = { title: "Ajuda | SIB", description: "O que fazer quando o cartão não é lido, está bloqueado ou foi perdido." };

const elo = "font-semibold underline underline-offset-4 hover:text-folha";

const PERGUNTAS: { grupo: string; itens: { pergunta: string; resposta: ReactNode }[] }[] = [
  {
    grupo: "Na entrada",
    itens: [
      { pergunta: "O leitor não consegue ler meu cartão", resposta: <>Abra <Link href="/aluno" className={elo}>a área do aluno</Link>, toque em “Mostrar na entrada” e aumente o brilho da tela. Se ainda não ler, a portaria pode digitar o código escrito no cartão.</> },
      { pergunta: "Apareceu “Desconhecido”", resposta: "O código não é de nenhum cartão do SIB. Confira se digitou as oito letras e números. Nesta demonstração, um aluno cadastrado em um aparelho não existe nos outros." },
      { pergunta: "Apareceu “Cancelado”", resposta: "É um cartão antigo, que já foi trocado. Use o cartão novo: ele aparece na área do aluno." },
    ],
  },
  {
    grupo: "Problemas com o cartão",
    itens: [
      { pergunta: "Meu cartão foi bloqueado", resposta: <>Só a secretaria pode liberar. Na demonstração, você faz isso em <Link href="/servidor?situacao=bloqueado" className={elo}>Servidor, na lista de bloqueados</Link>.</> },
      { pergunta: "Perdi meu cartão ou fui roubado", resposta: <>Avise logo em “Perdi meu cartão”, na <Link href="/aluno" className={elo}>área do aluno</Link>. Ele para de abrir a catraca na hora, e a secretaria emite outro.</> },
      { pergunta: "Achei o cartão que tinha perdido", resposta: "Se a secretaria ainda não emitiu outro, ela pode liberar o mesmo cartão. Se já emitiu, o antigo não volta a funcionar." },
    ],
  },
  {
    grupo: "Sobre a demonstração",
    itens: [
      { pergunta: "A câmera não abre", resposta: "O navegador só libera a câmera em endereços seguros, que começam com https, e depois que você permite. Se negou sem querer, libere no ícone ao lado do endereço. Dá para usar tudo digitando o código." },
      { pergunta: "Para onde vão meus dados?", resposta: "Para lugar nenhum. O que você cadastra fica guardado só neste navegador, e a imagem da câmera não é gravada nem enviada. “Recomeçar” apaga tudo." },
    ],
  },
];

export default function Ajuda() {
  return (
    <PaginaTexto titulo="O cartão não passou?" resumo="Procure abaixo a mensagem que apareceu ou o que aconteceu com o seu cartão.">
      <div className="grid gap-14 lg:gap-20">
        {PERGUNTAS.map(({ grupo, itens }) => (
          <section key={grupo} aria-label={grupo} className="grid gap-5 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2 className="font-titulo text-2xl leading-tight lg:text-3xl">{grupo}</h2>
            <div className="border-t-2 border-tinta">
              {itens.map(({ pergunta, resposta }) => (
                <details key={pergunta} className="group border-b-2 border-tinta">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-xl font-semibold hover:text-folha [&::-webkit-details-marker]:hidden">
                    {pergunta}
                    <Plus aria-hidden className="size-7 shrink-0 transition-transform duration-200 group-open:rotate-45" />
                  </summary>
                  <p className="max-w-[60ch] pb-6 text-lg leading-relaxed">{resposta}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </PaginaTexto>
  );
}
