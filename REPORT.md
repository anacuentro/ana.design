# Relatório de verificação de acessibilidade

Segue o modelo `templates/REPORT.md` do [A11Y.md](https://github.com/fecarrico/A11Y.md/blob/main/docs/pt-BR/A11Y.md).

## 📌 Contexto da validação

- **Escopo:** as 9 páginas do site (`index`, `sobre`, `palestras`, `conteudo`, `portfolio`, `projeto-especificacao`, `projeto-saude`, `declaracao` e `conteudo/precisamos-falar-sobre-acessibilidade-nos-eventos`).
- **Perfil de conformidade:** 🛡️ Shield (WCAG 2.2 AAA): texto 7:1, componentes 3:1, fonte mínima 14px, alvo mínimo 44×44px.
- **Data:** 10/11/2026.
- **Nível de verificação:** **self-reported**. Quem gerou o código também rodou as checagens. Os itens marcados com `[ ]` precisam de uma pessoa.
- **Ferramentas:** axe-core 4.10.2 (regras `wcag2a`, `wcag2aa`, `wcag2aaa`, `wcag21a`, `wcag21aa`, `wcag22aa` e `best-practice`) rodando no Chromium via Playwright, nos temas claro e escuro e com a camada de especificação ligada e desligada, mais medições por script (tamanho de alvo, fonte mínima, reflow e ordem do Tab).

## 1. Verificação técnica

- [x] axe-core sem nenhuma violação de WCAG (A, AA e AAA) nas 9 páginas, nos temas claro e escuro (inclui `color-contrast-enhanced`, AAA).
- [ ] Um aviso de boa prática (`region`) permanece em todas as páginas: o botão "exibir preferências" da ferramenta de terceiros é inserido fora das regiões da página. Não é um critério da WCAG.
- [x] HTML semântico: um `<h1>` por página, títulos sem pular nível, `<header>`, `<nav>`, `<main>` e `<footer>` em todas as páginas.
- [x] `lang="pt-BR"` em todas as páginas (removidas as tags `<html lang="en">` duplicadas).
- [x] `<title>` único e descritivo em cada página (SC 2.4.2).
- [x] Sem IDs repetidos e sem links vazios.
- [x] Imagens com `alt` descritivo, e a miniatura dentro do card do portfólio com `alt=""`, porque o título do card já nomeia o link.

## 2. Ordem do Tab e foco

- [x] Ordem do Tab verificada por script em `index` e `projeto-especificacao`: pular para o conteúdo, menu, conteúdo, rodapé, sem armadilhas.
- [x] Link "Pular para o conteúdo" em todas as páginas, levando o foco para `<main id="conteudo">` (SC 2.4.1).
- [x] Foco visível: contorno sólido de 3px com 3px de afastamento, azul #0A4A9E (8,19:1 no fundo claro) ou #9EC5FF (10,06:1 no escuro).
- [x] Botão "Especificação de acessibilidade": `<button>` nativo com `aria-pressed`. As etiquetas que ele mostra são decorativas (`aria-hidden`) e não entram na ordem do Tab.
- [x] "Voltar ao topo" aponta para `#topo`, que existe.
- [ ] Ordem do Tab conferida manualmente nas demais páginas.

## 3. Comportamento

- [x] Links que abrem nova janela avisam isso no nome acessível ("abre em uma nova janela") e com um ícone (SC 3.2.5 AAA). Antes, os links de Palestras avisavam, mas não abriam nova janela.
- [x] O site não tem formulários, mensagens dinâmicas nem limite de tempo.

## 4. Percepção visual

- [x] Contraste de texto ≥ 7:1 em todas as combinações (valores no topo de `assets/stylesheet.css`).
- [x] Fonte mínima de 14px (rótulos), texto corrido em 18px.
- [x] Alvos de toque ≥ 44×44px no menu, nos contatos do rodapé, nos títulos de palestras e artigos, nos cards, nos botões e no controle da animação. Links dentro de frases seguem a exceção "inline" do SC 2.5.5.
- [x] Texto corrido com no máximo 80 caracteres por linha, entrelinha de 1,6, espaço após o parágrafo igual a 2× a fonte e alinhado à esquerda.
- [x] Reflow em 320px sem rolagem horizontal, nas 9 páginas, nos dois temas e com as etiquetas de especificação ligadas (SC 1.4.10).
- [x] Links reconhecíveis sem depender de cor: sempre sublinhados.
- [x] Modo escuro automático via `prefers-color-scheme`, também acima de 7:1.
- [ ] Zoom de 200% conferido em navegador real (SC 1.4.4).
- [ ] Passada com simuladores de daltonismo.
- [ ] Teste com espaçamento de texto aumentado (SC 1.4.12) via bookmarklet.

## 5. Mídia e movimento

- [x] O GIF animado de `projeto-especificacao` só aparece quando a pessoa abre "Ver animação", e para quando a seção é fechada (SC 2.2.2).
- [x] Animações e transições desligadas com `prefers-reduced-motion: reduce`.
- [x] Entrada suave ao rolar (`assets/site.js`): opacidade e deslocamento de 16px por 0,5s, uma única vez por elemento. Não roda com `prefers-reduced-motion: reduce` nem com "Pausar animações" do painel de preferências, e sem JavaScript nada fica escondido (SC 2.3.3). Verificado por script: com movimento reduzido nenhum elemento é escondido, e o foco do teclado nunca cai em conteúdo ainda invisível.
- [x] Não há vídeo, áudio nem conteúdo que pisca.

## 6. Carga cognitiva

- [x] Menu, rodapé de contato e link para a declaração de acessibilidade iguais e na mesma posição em todas as páginas (SC 3.2.3, 3.2.6).
- [x] Nada precisa ser lembrado entre páginas e não há campos para preencher.

## 7. Precisa de uma pessoa

- [ ] Navegação com leitor de tela (NVDA no Windows e VoiceOver no macOS e iOS).
- [ ] Controle por voz, falando o rótulo visível de cada link (SC 2.5.3).
- [ ] Revisão do texto alternativo das imagens por quem conhece os projetos.
- [ ] Painel de preferências (`ferramentas/`) testado com teclado e leitor de tela, em todos os temas de contraste, combinado com o modo escuro do site.

## 📝 Notas

- `projeto-saude.html` existe mas não está listado no portfólio. Isso não mudou nesta revisão.
- Não há desvios aceitos, então não existe `EXCEPTIONS.md`.
- O Google Analytics (`gtag.js`) da home é um script de terceiros e não foi auditado.
- A ferramenta de preferências em `ferramentas/` vem de https://github.com/acessibilidade/preferencias-a11y (versão 1.10.0), copiada sem alterações. O código não faz chamadas de rede e guarda as escolhas só no `localStorage`. O repositório de origem não tem arquivo de licença, o que precisa ser confirmado com quem mantém o projeto. As fontes incluídas têm licença SIL OFL.
- A declaração de acessibilidade (`declaracao.html`) diz "em avaliação" e deve ser atualizada quando os testes manuais acima forem concluídos.
