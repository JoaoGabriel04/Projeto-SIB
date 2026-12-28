"use client";

import { Maximize, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const MARGEM = 4; // quiet zone, in modules

export function TelaQr({ nome, codigo, qr }: { nome: string; codigo: string; qr: boolean[][] }) {
  const [aberto, setAberto] = useState(false);
  const lado = qr.length + MARGEM * 2;

  // Keeps the screen on while the code is shown; browsers without it just ignore
  useEffect(() => {
    if (!aberto) return;
    let trava: WakeLockSentinel | undefined;
    let fim = false;
    const pedir = () => {
      if (document.visibilityState !== "visible") return;
      navigator.wakeLock?.request("screen").then((t) => (fim ? t.release() : void (trava = t))).catch(() => {});
    };
    pedir();
    document.addEventListener("visibilitychange", pedir);
    return () => {
      fim = true;
      document.removeEventListener("visibilitychange", pedir);
      trava?.release().catch(() => {});
    };
  }, [aberto]);

  return (
    <Dialog open={aberto} onOpenChange={setAberto}>
      <DialogTrigger render={<Button className="h-14 w-full text-lg" />}>
        <Maximize aria-hidden /> Mostrar na entrada
      </DialogTrigger>
      <DialogContent
        showCloseButton={false}
        className="top-0 left-0 flex h-dvh max-h-none w-full max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-none bg-white p-0 sm:max-w-none landscape:flex-row"
      >
        <div className="@container-[size] grid min-h-0 min-w-0 flex-1 place-items-center landscape:aspect-square landscape:h-full landscape:flex-none">
          <svg viewBox={`${-MARGEM} ${-MARGEM} ${lado} ${lado}`} className="size-[min(100cqw,100cqh)] text-tinta" shapeRendering="crispEdges" role="img" aria-label={`QR Code do cartão ${codigo}`}>
            {qr.flatMap((linha, y) => linha.map((cheio, x) => cheio && <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />))}
          </svg>
        </div>
        <div className="flex shrink-0 flex-col items-center gap-3 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-center landscape:min-w-0 landscape:flex-1 landscape:shrink landscape:justify-center landscape:py-5">
          <DialogTitle className="pr-0 text-xl wrap-anywhere">{nome}</DialogTitle>
          <DialogDescription>
            <span className="block text-lg font-semibold text-tinta">{codigo}</span>
            Aproxime a tela do leitor da portaria.
          </DialogDescription>
          <DialogClose render={<Button variant="outline" className="w-full max-w-72" />}>
            <X aria-hidden /> Fechar
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
