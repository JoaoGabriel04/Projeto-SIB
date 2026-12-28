import { Logo } from "./logo";

type Props = { nome: string; detalhe: string; codigo: string; qr: boolean[][] };

export function Cartao({ nome, detalhe, codigo, qr }: Props) {
  const lado = qr.length;
  return (
    <div className="@container relative aspect-[1.586] w-full rounded-[6%/9.5%] bg-white text-tinta shadow-[0_18px_40px_-18px_rgb(7_40_31/0.55)]">
      <div className="absolute inset-[5.5cqw] grid grid-cols-[47%_1fr] gap-[5cqw]">
        <svg viewBox={`0 0 ${lado} ${lado}`} className="w-full self-center" role="img" aria-label={`QR Code do cartão ${codigo}`} shapeRendering="geometricPrecision">
          {qr.flatMap((linha, y) =>
            linha.map((cheio, x) => cheio && <rect key={`${x}-${y}`} data-modulo x={x + 0.02} y={y + 0.02} width="0.96" height="0.96" rx="0.22" fill="currentColor" />),
          )}
        </svg>
        <div className="flex min-w-0 flex-col">
          <Logo className="w-[13cqw] text-folha" />
          <p data-nome className="mt-auto line-clamp-3 font-titulo text-[5.4cqw] leading-[1.15] wrap-anywhere">{nome}</p>
          <p className="mt-[1.5cqw] text-[3.9cqw] leading-tight text-tinta-suave">{detalhe}</p>
          <p className="mt-[0.5cqw] text-[3.9cqw] leading-tight text-tinta-suave">{codigo}</p>
        </div>
      </div>
    </div>
  );
}
