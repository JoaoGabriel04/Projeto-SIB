const hora = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" });
const dia = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "numeric", month: "long" });

export const horaDe = (iso: string) => hora.format(new Date(iso));

export const ehHoje = (iso: string) => new Date(iso).toDateString() === new Date().toDateString();

/** "Hoje", "Ontem" or "segunda-feira, 9 de março". */
export function diaDe(iso: string): string {
  if (ehHoje(iso)) return "Hoje";
  const ontem = new Date();
  ontem.setDate(ontem.getDate() - 1);
  return new Date(iso).toDateString() === ontem.toDateString() ? "Ontem" : dia.format(new Date(iso));
}
