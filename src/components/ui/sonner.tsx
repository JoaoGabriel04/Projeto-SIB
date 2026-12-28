"use client"

import { Toaster as Sonner } from "sonner"

/** Notices with room for an "undo" button; above the bottom bar on phones. */
export function Toaster() {
  return (
    <Sonner
      className="font-sans!"
      position="bottom-center"
      mobileOffset={{ bottom: "calc(5.5rem + env(safe-area-inset-bottom))" }}
      duration={6000}
      containerAriaLabel="Avisos"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "flex w-full items-center gap-3 rounded-2xl bg-tinta px-5 py-3 text-base font-semibold text-white shadow-lg sm:w-96",
          actionButton: "ml-auto h-11 shrink-0 cursor-pointer rounded-xl bg-menta px-4 font-semibold text-tinta",
        },
      }}
    />
  )
}
