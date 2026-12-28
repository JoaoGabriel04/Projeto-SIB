# SIB v2

Identificação de alunos na entrada da escola com cartão de QR Code. Este é um trabalho de escola de 2022, refeito do zero em 2026.

![Página inicial do SIB: um cartão com QR Code ao lado do leitor da catraca](docs/abertura.webp)

> **É uma demonstração.** Os alunos são fictícios, não há login e os dados ficam só no navegador. Não é um sistema oficial do IFMA.

## O que dá para fazer

| Aluno | Portaria | Servidor |
|---|---|---|
| <img src="src/imagens/tela-aluno.webp" width="230" alt="Tela do aluno com o cartão ativo"> | <img src="src/imagens/tela-portaria.webp" width="230" alt="Tela da portaria com a palavra Liberado"> | <img src="src/imagens/tela-servidor.webp" width="230" alt="Tela do servidor com a lista de alunos"> |
| Mostra o cartão em tela cheia, vê as entradas e avisa se perdeu | Lê o cartão pela câmera ou pelo código e vê quem pode entrar | Cadastra, busca, bloqueia, libera e emite cartões |

**Para experimentar:** cadastre um aluno em *Servidor*, leia o código dele em *Portaria*, bloqueie e leia de novo.

## Como rodar

Precisa do [Node.js](https://nodejs.org) 24.

```bash
git clone -b SIB-v2 https://github.com/JoaoGabriel04/Projeto-SIB.git
cd Projeto-SIB
npm install
npm run dev
```

Abra http://localhost:3000. A câmera só funciona em `localhost` ou em endereço `https`.

| Comando | O que faz |
|---|---|
| `npm run dev` | liga o site para desenvolver |
| `npm run build` e `npm start` | monta e liga a versão final |
| `npm test` | testa as regras |
| `npm run test:e2e` | testa o caminho completo no Chrome instalado, em tamanho de computador e de celular |
| `npm run lint` | confere o código |

## O que mudou desde 2022

| 2022 | 2026 |
|---|---|
| Senha escrita na própria página | Demonstração aberta, que diz que não tem senha |
| O QR dizia "Liberado", e dava para falsificar | O QR leva só um código, e o sistema responde |
| Uma página copiada para cada aluno | Uma só tela, que serve para qualquer aluno |
| QR feito por um serviço que saiu do ar | QR criado no próprio site |
| 28 MB, quase tudo em imagens | Cerca de 1,3 MB |

## Feito com

[Next.js](https://nextjs.org), [React](https://react.dev) e [TypeScript](https://www.typescriptlang.org) na estrutura; [Tailwind CSS](https://tailwindcss.com) e [shadcn/ui](https://ui.shadcn.com) no visual; [GSAP](https://gsap.com) na abertura; [React Hook Form](https://react-hook-form.com) e [Zod](https://zod.dev) no cadastro; [qrcode](https://github.com/soldair/node-qrcode) e [barcode-detector](https://github.com/Sec-ant/barcode-detector) para criar e ler o QR; [Vitest](https://vitest.dev) e [Playwright](https://playwright.dev) nos testes.

```
src/app/          páginas; (demo) reúne aluno, portaria e servidor
src/components/   cartão, leitor, menu e componentes básicos em ui/
src/lib/          regras do sistema, sem tela, com testes
e2e/              teste do caminho completo
```

O plano do projeto está em [planta.md](planta.md). A versão de 2022 continua na ramificação [`main`](https://github.com/JoaoGabriel04/Projeto-SIB/tree/main).

## Autoria

João Gabriel Castro Silva, com cinco colegas de turma na versão de 2022. Licença [MIT](LICENSE).
