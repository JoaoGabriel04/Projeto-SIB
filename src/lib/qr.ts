import QRCode from "qrcode";

/** Rows of dark (true) and light modules. */
export function matrizQr(texto: string): boolean[][] {
  const { size, data } = QRCode.create(texto, { errorCorrectionLevel: "M" }).modules;
  return Array.from({ length: size }, (_, y) => Array.from({ length: size }, (_, x) => Boolean(data[y * size + x])));
}
