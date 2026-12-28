# Planta: novo SIB (2026)

Refatoração do projeto escolar de 2022. Situação: **aprovada em 2026-12-28; etapa 1 em revisão**.
Pasta: `C:\Projetos\sib`. Ramificação: `refatoracao-2026` (a `main` fica intacta). Enviar ao GitHub só depois de aprovado e conferido.

## 1. O que existe hoje
20 páginas HTML, 27 MB, quase tudo em imagens grandes sem compressão.

| Hoje | Problema | No novo |
|---|---|---|
| Login com usuário e senha escritos na página | não protege nada | escolha de perfil, avisada como demonstração, sem senha |
| Gerar QR pelo serviço do Google | o serviço responde 404: **não funciona mais** | QR gerado no próprio site |
| "Liberado" escrito dentro do QR | qualquer um falsifica | o QR leva só um código; a situação é consultada |
| Sete páginas quase iguais, uma por aluno | copiar para cada aluno | uma página com dados |
| Erros do cadastro aparecem um por vez, só em cor | difícil de corrigir | todos juntos, com o motivo ao lado |
| Fundos de montanha e floresta | não têm ligação com o assunto | o cartão e a catraca são a imagem |
| Nomes e matrículas de pessoas reais | dados pessoais expostos | só alunos fictícios |

Fica: o nome, a logo de quadradinhos, o verde, os três perfis e as funções.

## 2. Conceito: "Passe o cartão"
**O cartão nasce com o seu nome, passa no leitor e a catraca abre para o site.**

Sequência da abertura (`/`):
1. Texto e cartão já aparecem prontos, com um nome fictício. Nada espera carregar.
2. A pessoa digita um nome (opcional). O cartão muda na hora e o QR se remonta em quadradinhos.
3. Ela arrasta o cartão até o leitor, ou toca em "Passar cartão" (mesmo resultado, também pelo teclado).
4. O leitor acende verde e escreve "Entrada liberada". As duas folhas da catraca se abrem e mostram a seção seguinte. Cerca de 1,2 s.
5. Quem não quiser brincar só rola a página: **a rolagem nunca fica presa.**

O nome digitado não sai do navegador. Com "reduzir movimento", o cartão troca de lugar sem animação.

## 3. Aparência
- **Cores:** verde-menta `#1FE3A2` (da logo) como fundo inteiro da abertura; tinta `#07281F`; branco; menta clara `#EAFBF4`; amarelo de catraca `#FFC83D` para atenção; vermelho `#C42B1C` só para "bloqueado". Contrastes calculados: de 5,7 a 15,8.
- **Letras:** Unbounded nos títulos (larga e arredondada, como a logo) e Figtree no texto. Gratuitas, servidas pelo próprio site.
- **Forma própria:** o quadrado de canto arredondado da logo. Aparece no QR, nos ícones de situação, nas divisões e no fecho.
- **Imagem principal:** o cartão, desenhado em código. Sem foto de banco e sem custo.
- **Sem o símbolo do IFMA.** No rodapé: "Projeto estudantil de 2022, refeito em 2026. Não é um sistema oficial do IFMA."

## 4. Páginas
| Página | Tarefa principal |
|---|---|
| `/` | entender o SIB passando um cartão; depois: como funciona (3 passos), os três perfis, segurança, a história de 2022 a 2026, botão "Experimentar" |
| `/entrar` | escolher aluno, portaria ou servidor |
| `/aluno` | mostrar o cartão na entrada (QR grande, tela cheia); ver as últimas entradas; avisar perda, que bloqueia o cartão |
| `/portaria` | ler o cartão pela câmera, digitar o código ou escolher um exemplo; ver **liberado** ou **bloqueado** bem grande, com cor, ícone e palavra; entradas do dia |
| `/servidor` | lista de alunos com busca e filtro no endereço; cadastrar; bloquear e liberar, com desfazer; emitir cartão novo, que cancela o antigo |
| `/ajuda` | perguntas frequentes de 2022, reescritas |
| `/sobre` | o projeto, as ferramentas e os créditos |

Celular: áreas internas com barra embaixo. Computador: menu ao lado. Botão "Recomeçar demonstração" sempre disponível.

## 5. Regras
- Aluno: nome, matrícula fictícia, turma, código do cartão, situação (`ativo`, `bloqueado`, `perdido`).
- Código do cartão: aleatório (`crypto`), nunca em sequência. Emitir outro cancela o anterior.
- Leitura: código desconhecido, cartão cancelado, bloqueado e liberado têm mensagens diferentes. A mesma leitura em menos de 3 s não conta duas vezes.
- O cadastro pede só nome, matrícula e turma. Endereço, CEP e senha saem: o sistema não usa.
- Dados só no navegador (`localStorage`), com versão e validação; se vierem quebrados, volta aos exemplos.
- **Limite da demonstração, dito na tela:** cada aparelho tem os seus dados. Um cartão criado no celular não existe no computador; os alunos de exemplo existem em todos.

## 6. Ferramentas
| Tarefa | Escolha | Motivo |
|---|---|---|
| Estrutura | Next.js (App Router), React, TypeScript `strict` | várias páginas, prontas no servidor, base para um sistema real depois |
| Estilo | Tailwind CSS 4 | cores e letras da marca num lugar só |
| Componentes | shadcn/ui, redesenhado com a nossa forma; ícones Lucide | acessível de fábrica |
| Animação | GSAP com `useGSAP` e `Draggable` na abertura; CSS no resto | sequência coreografada e arrasto |
| Formulário | React Hook Form + Zod | erros claros, regra única |
| Gerar QR | `qrcode` | no próprio site |
| Ler QR | `barcode-detector`, baixado só ao abrir a câmera | funciona também onde o navegador não tem leitor próprio |
| Testes | Vitest nas regras; Playwright no caminho principal | |

Não entram: banco, servidor de API, TanStack Query, Zustand, Three.js, Lenis. Nada aqui precisa deles.

## 7. Desempenho
Aplica: HTML pronto, fontes próprias, pouco JavaScript, código dividido por página, leitor de QR só sob demanda, busca filtrada na hora, medidas no celular (LCP até 2,5 s, INP até 200 ms, CLS até 0,1). Skeleton nas áreas internas enquanto lê os dados do navegador, só para o conteúdo não pular.
Não se aplica: paginação de API, fila, Redis, banco, N+1, pool, streaming de IA, várias instâncias. Não há servidor de dados.

## 8. Etapas
1. **Base e abertura.** Estrutura, cores, cartão, leitor e catraca. *Mostro no computador e no celular antes de seguir.*
2. **Regras e dados**, com testes.
3. **Áreas internas**, por subagentes, um dono por pasta: `aluno`, `portaria`, `servidor`.
4. **Página inicial completa**, ajuda e sobre.
5. **Conferência:** tarefa principal pelo teclado e em 390 px, erros de propósito, 320 px, deitado, "reduzir movimento", internet lenta, câmera.
6. README novo, `git` registrado e envio da ramificação, com o seu sim.

Cada etapa pronta vira um registro no `git`. Os arquivos de 2022 saem desta ramificação e continuam na `main`.

## 9. Pronto quando
- alguém que nunca viu o SIB entende e passa o cartão sem ajuda;
- cadastrar, ler na portaria, bloquear e ler de novo funciona de ponta a ponta;
- um cartão mostrado no celular é lido pela câmera do computador (alunos de exemplo);
- nenhum dado de pessoa real no código, nas imagens ou nos exemplos.

## 10. Precisa de você
- **Créditos:** a página "Sobre" de 2022 lista você e mais cinco colegas. Por padrão, entram o seu nome e "com cinco colegas de turma"; os nomes deles, só se eles concordarem.
- **Celular:** testar a abertura e a câmera no seu iPhone.
