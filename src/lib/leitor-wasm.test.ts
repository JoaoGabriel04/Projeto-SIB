import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { expect, test } from "vitest";

test("the QR reader file we serve is the one of the installed package", () => {
  const pacote = createRequire(createRequire(import.meta.url).resolve("barcode-detector/ponyfill")).resolve("zxing-wasm/reader/zxing_reader.wasm");
  // After updating barcode-detector, copy the file from node_modules/zxing-wasm again
  expect(readFileSync("public/leitor/zxing_reader.wasm").equals(readFileSync(pacote))).toBe(true);
});
