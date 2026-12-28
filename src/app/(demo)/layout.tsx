import { Navegacao } from "@/components/navegacao";
import { Toaster } from "@/components/ui/sonner";

export default function AreaInterna({ children }: LayoutProps<"/">) {
  return (
    <div className="min-h-dvh md:flex">
      <a href="#conteudo" className="sr-only z-50 rounded-xl bg-menta p-4 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Pular para o conteúdo</a>
      <Navegacao />
      <main id="conteudo" tabIndex={-1} className="min-w-0 flex-1 px-5 pt-8 pb-[calc(7rem+env(safe-area-inset-bottom))] outline-none md:px-10 md:pt-12 md:pb-16">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
      <Toaster />
    </div>
  );
}
