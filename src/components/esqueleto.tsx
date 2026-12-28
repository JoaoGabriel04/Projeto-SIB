import { cn } from "@/lib/utils";

/** Holds the place of content while the browser's data is read. */
export const Esqueleto = ({ className }: { className?: string }) => <div aria-hidden className={cn("animate-pulse rounded-3xl bg-menta-clara", className)} />;
