/** Touching squares: gaps, or corners rounder than this, make readers fail. */
export function Qr({ qr, rotulo, className }: { qr: boolean[][]; rotulo: string; className?: string }) {
  return (
    <svg viewBox={`0 0 ${qr.length} ${qr.length}`} className={className} role="img" aria-label={rotulo}>
      {qr.flatMap((linha, y) => linha.map((cheio, x) => cheio && <rect key={`${x}-${y}`} data-modulo x={x} y={y} width="1" height="1" rx="0.2" fill="currentColor" />))}
    </svg>
  );
}
