"use client";

import { Camera as IconeCamera, CameraOff } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const ERROS = {
  semHttps: "A câmera só funciona em endereço seguro (https). Digite o código do cartão.",
  negada: "A câmera foi bloqueada. Libere o acesso no ícone ao lado do endereço e ligue de novo.",
  semCamera: "Nenhuma câmera encontrada neste aparelho. Digite o código do cartão.",
  ocupada: "A câmera está em uso por outro programa. Feche-o e ligue de novo.",
  leitor: "Não deu para carregar o leitor de QR. Confira a conexão e ligue de novo.",
  outro: "Não deu para abrir a câmera. Digite o código do cartão.",
};

const POR_NOME: Record<string, keyof typeof ERROS> = {
  NotAllowedError: "negada",
  SecurityError: "negada",
  NotFoundError: "semCamera",
  OverconstrainedError: "semCamera",
  NotReadableError: "ocupada",
  AbortError: "ocupada",
};

const INTERVALO_MS = 150;
/** Empty frames before a card counts as gone, so one blurred frame does not read it again. */
const FALHAS_PARA_SAIR = 6;

export function Camera({ aoLer }: { aoLer: (codigo: string) => void }) {
  const [fase, setFase] = useState<"desligada" | "abrindo" | "ligada">("desligada");
  const [erro, setErro] = useState<keyof typeof ERROS | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const fluxo = useRef<MediaStream | null>(null);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  /** Each start or stop bumps it; late answers from an older session are dropped. */
  const sessao = useRef(0);

  function soltar() {
    sessao.current++;
    clearTimeout(espera.current);
    fluxo.current?.getTracks().forEach((t) => t.stop());
    fluxo.current = null;
    if (video.current) video.current.srcObject = null;
  }

  function desligar(motivo: keyof typeof ERROS | null = null) {
    soltar();
    setFase("desligada");
    setErro(motivo);
  }

  // Leaving the screen (unmount or kept hidden by Next) and hiding the tab both release the camera
  useEffect(() => {
    const parar = () => {
      soltar();
      setFase("desligada");
    };
    const aoEsconder = () => {
      if (document.hidden) parar();
    };
    document.addEventListener("visibilitychange", aoEsconder);
    addEventListener("pagehide", parar);
    return () => {
      document.removeEventListener("visibilitychange", aoEsconder);
      removeEventListener("pagehide", parar);
      parar();
    };
  }, []);

  async function ligar() {
    if (!window.isSecureContext) return desligar("semHttps");
    if (!navigator.mediaDevices?.getUserMedia) return desligar("semCamera");
    soltar();
    const minha = sessao.current;
    const velha = () => minha !== sessao.current;
    setErro(null);
    setFase("abrindo");

    try {
      const novo = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
      if (velha()) return novo.getTracks().forEach((t) => t.stop());
      fluxo.current = novo;
      novo.getVideoTracks()[0].addEventListener("ended", () => !velha() && desligar("outro"));
      video.current!.srcObject = novo;
      await video.current!.play();
    } catch (e) {
      if (!velha()) desligar((e instanceof Error && POR_NOME[e.name]) || "outro");
      return;
    }

    try {
      const { BarcodeDetector, prepareZXingModule } = await import("barcode-detector/ponyfill");
      // Served by this site: the package default is a third-party CDN
      await prepareZXingModule({
        overrides: { locateFile: (arquivo: string, prefixo: string) => (arquivo.endsWith(".wasm") ? `/leitor/${arquivo}` : prefixo + arquivo) },
        fireImmediately: true,
      });
      if (velha()) return;
      const detector = new BarcodeDetector({ formats: ["qr_code"] });
      setFase("ligada");

      // A card held in front of the camera counts once, until it leaves the picture
      const naImagem = new Map<string, number>();
      const olhar = async () => {
        try {
          const achados = await detector.detect(video.current!);
          if (velha()) return;
          for (const [valor, falhas] of naImagem) {
            if (falhas + 1 >= FALHAS_PARA_SAIR) naImagem.delete(valor);
            else naImagem.set(valor, falhas + 1);
          }
          for (const { rawValue } of achados) {
            if (!naImagem.has(rawValue)) aoLer(rawValue);
            naImagem.set(rawValue, 0);
          }
        } catch {} // a frame that is not ready yet: try the next one
        if (!velha()) espera.current = setTimeout(olhar, INTERVALO_MS);
      };
      olhar();
    } catch {
      if (!velha()) desligar("leitor");
    }
  }

  const desligada = fase === "desligada";
  return (
    <section aria-label="Câmera">
      {/* Picture above the button: on a phone the result and the picture fit on one screen */}
      <div hidden={desligada} className="mb-3">
        <div className="relative overflow-hidden rounded-3xl bg-tinta">
          <video ref={video} muted playsInline aria-label="Imagem da câmera" className="aspect-4/3 max-h-[24dvh] lg:max-h-[48dvh] [@media(max-height:500px)]:max-h-[40dvh] w-full object-cover" />
          <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 aspect-square h-3/4 -translate-1/2 rounded-3xl border-4 border-menta" />
        </div>
        <p role="status" className="sr-only lg:not-sr-only lg:mt-2 lg:text-center text-tinta-suave">
          {fase === "abrindo" ? "Abrindo a câmera. Permita o acesso se o navegador perguntar." : "Mostre o QR do cartão dentro do quadrado."}
        </p>
      </div>
      <Button className="h-14 w-full px-2 text-lg" variant={desligada ? "default" : "outline"} onClick={() => (desligada ? ligar() : desligar())}>
        {desligada ? <IconeCamera aria-hidden /> : <CameraOff aria-hidden />}
        {desligada ? "Ligar câmera" : "Desligar câmera"}
      </Button>
      {erro && (
        <p role="alert" className="mt-3 rounded-xl border-2 border-vermelho p-3 leading-snug">
          {ERROS[erro]}
        </p>
      )}
    </section>
  );
}
