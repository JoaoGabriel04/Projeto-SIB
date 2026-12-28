import { expect, test, type Page } from "@playwright/test";

let erros: string[];
test.beforeEach(({ page }) => {
  erros = [];
  page.on("console", (m) => ["error", "warning"].includes(m.type()) && erros.push(m.text()));
  page.on("pageerror", (e) => erros.push(e.message));
  page.on("request", (r) => /^https?:/.test(r.url()) && new URL(r.url()).host !== "localhost:5192" && erros.push(`outside request: ${r.url()}`));
});
test.afterEach(() => expect(erros).toEqual([]));

async function area(page: Page, nome: string) {
  await page.getByRole("navigation", { name: "Áreas" }).getByRole("link", { name: nome }).click();
  await expect(page).toHaveURL(new RegExp(`/${nome.toLowerCase()}$`));
}

async function lerNaPortaria(page: Page, codigo: string, palavra: string) {
  await area(page, "Portaria");
  await page.getByLabel("Código do cartão").fill(codigo);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status").filter({ hasText: palavra }).first()).toBeVisible();
}

test("register, enter, block, be refused, replace the card", async ({ page }) => {
  await page.goto("/entrar");
  await page.getByRole("link", { name: /^Servidor/ }).click();
  await page.getByRole("button", { name: "Cadastrar aluno" }).click();
  const janela = page.getByRole("dialog");

  // every mistake at once, focus on the first
  await janela.getByLabel("Nome").fill("Lia");
  await janela.getByLabel("Matrícula").fill("ex26001");
  await page.keyboard.press("Enter");
  await expect(janela.getByText("Escreva nome e sobrenome.")).toBeVisible();
  await expect(janela.getByText("Já existe um aluno com esta matrícula.")).toBeVisible();
  await expect(janela.getByText("Escolha a turma.")).toBeVisible();
  await expect(janela.getByLabel("Nome")).toBeFocused();

  await janela.getByLabel("Nome").fill("Lia Castro");
  await janela.getByLabel("Matrícula").fill("EX26100");
  await janela.getByLabel("Turma").selectOption({ index: 1 });
  await janela.getByRole("button", { name: /^Cadastrar/ }).click();
  await expect(janela.getByText("Aluno cadastrado")).toBeVisible();
  const codigo = (await janela.innerText()).match(/SIB-[A-Z0-9]{8}/)![0];
  await janela.getByRole("button", { name: "Concluir" }).click();

  await lerNaPortaria(page, codigo.toLowerCase(), "Liberado");

  await area(page, "Servidor");
  await page.getByLabel(/^Buscar/).fill("lia cas");
  await expect(page).toHaveURL(/busca=lia/);
  await page.getByRole("button", { name: /^Bloquear.*Lia/ }).click();
  await lerNaPortaria(page, codigo, "Bloqueado");

  await area(page, "Servidor");
  await page.getByLabel(/^Buscar/).fill("lia cas");
  await page.getByRole("button", { name: /cartão.*Lia Castro/i }).last().click();
  await page.getByRole("dialog").getByRole("button", { name: /Emitir/ }).click();
  await lerNaPortaria(page, codigo, "Cancelado");

  // survives a reload, and the student sees the history
  await area(page, "Aluno");
  await page.reload();
  await page.getByLabel("Ver como").selectOption({ label: "Lia Castro" });
  await expect(page.getByText("Liberada")).toBeVisible();
  await expect(page.getByText("Barrada: bloqueado")).toBeVisible();
  await expect(page.getByText("Barrada: cartão antigo")).toBeVisible();
});

test("lost card stops at the gate, undo brings it back, restart cleans everything", async ({ page }) => {
  await page.goto("/aluno");
  const perder = async () => {
    await page.getByRole("button", { name: "Perdi meu cartão" }).click();
    await page.getByRole("dialog").getByRole("button", { name: /perd/i }).last().click();
    await expect(page.getByText("Cartão perdido").first()).toBeVisible();
  };
  await perder();
  await page.getByRole("button", { name: "Desfazer" }).click();
  await expect(page.getByText("Pronto para entrar")).toBeVisible();
  await perder();
  await lerNaPortaria(page, "7K2MQ9XA", "Perdido");
  await page.getByRole("button", { name: "Recomeçar" }).filter({ visible: true }).click();
  await page.getByRole("button", { name: "Apagar e recomeçar" }).click();
  await lerNaPortaria(page, "7K2MQ9XA", "Liberado");
});

test("home to the areas; broken stored data falls back to the samples", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("sib-demonstracao", '{"versao":1,"alunos":[]}'));
  await page.goto("/");
  await page.getByLabel("Seu nome").fill("Rui");
  await page.keyboard.press("Enter");
  await expect(page.locator("#como-funciona")).toBeFocused();
  await expect(page.locator(".folha")).toHaveCount(0);
  await page.goto("/servidor");
  await expect(page.getByText("Ana Lima").filter({ visible: true }).first()).toBeVisible();
});

for (const rota of ["/", "/ajuda", "/sobre", "/entrar", "/aluno", "/portaria", "/servidor"])
  test(`${rota} fits narrow and low screens`, async ({ page }) => {
    for (const [width, height] of [[320, 568], [780, 390], [768, 1024], [1920, 1000]]) {
      await page.setViewportSize({ width, height });
      await page.goto(rota);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.waitForTimeout(200);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${width}`).toBeLessThanOrEqual(0);
    }
  });
