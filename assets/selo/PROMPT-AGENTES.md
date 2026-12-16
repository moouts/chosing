# Prompt para agentes de IA: aplicar o selo "Secured by CHOSING©" no rodapé

Copie o texto abaixo para o agente (Claude Code, Cursor, Codex etc.) que trabalha no repositório do site do cliente. Anexe ou disponibilize o arquivo `chosing-selo.js` (fica nesta pasta).

---

Você vai aplicar o selo de procedência **"Secured by CHOSING©"** no rodapé deste site. O selo é um componente web pronto, de arquivo único: `chosing-selo.js`. Ele desenha o adesivo em foil cinza metálico holográfico (arco-íris radial que muda com a inclinação) em WebGL2. Sem WebGL2, ele cai sozinho para uma versão estática. Não reescreva, não recrie e não "melhore" o selo: só instale e posicione.

## Antes de mexer
1. Confirme que este produto foi construído ou é operado pela CHOSING. Se não for, pare e avise: o selo não pode ser usado.
2. Leia o projeto: identifique o framework (HTML estático, Next.js, Nuxt, Astro, WordPress, Vite/React etc.), onde fica o componente de rodapé e onde ficam os arquivos estáticos públicos (`public/`, `static/`, `assets/`).
3. Não mude nada além do necessário: layout, cores, tipografia e conteúdo do rodapé do cliente ficam como estão.

## Instalação
1. Copie `chosing-selo.js` para a pasta de arquivos estáticos do projeto, sem editar o conteúdo (ex.: `public/chosing-selo.js`). Hospede no próprio site; não carregue de domínio de terceiros.
2. Carregue o script uma vez, com `defer`, só nas páginas que têm rodapé:
   - HTML: `<script src="/chosing-selo.js" defer></script>` antes de `</body>`.
   - Next.js: `<Script src="/chosing-selo.js" strategy="lazyOnload" />` no layout.
   - Outros frameworks: o equivalente a um script estático com carregamento adiado.
3. Insira o selo no rodapé, sempre como link para a página do selo, em nova aba:

```html
<a class="chosing-seal" href="[URL da página do selo]" target="_blank" rel="noopener"
   aria-label="Secured by CHOSING©, AI-First Standard CDS-AI v1.0. Abre em nova aba">
  <chosing-selo></chosing-selo>
</a>
```

   - `[URL da página do selo]`: use a URL oficial que a CHOSING informar. Se não tiver, mantenha o placeholder e avise no resumo final; nunca invente uma URL.
   - Em React/JSX, `<chosing-selo></chosing-selo>` funciona como está (custom element). Em TypeScript, declare o elemento em `JSX.IntrinsicElements` se o build reclamar.
   - Com SSR, o elemento é registrado só no navegador; não precisa de nenhum código no servidor.

4. Adicione este CSS ao CSS global ou ao do rodapé:

```css
/* Selo CHOSING: tamanho, respiro e foco. Não aplicar filtros, sombras, bordas ou cores. */
.chosing-seal{display:inline-block;line-height:0;margin:calc(var(--selo-w,280px) * .1) 0}
.chosing-seal chosing-selo{width:var(--selo-w,280px)}
.chosing-seal:focus-visible{outline:2px solid currentColor;outline-offset:6px}
@media (max-width:767px){
  .chosing-seal{--selo-w:220px;display:block;width:var(--selo-w);margin:32px auto}
}
```

## Posição e tamanho
- **Desktop:** no rodapé, alinhado ao bloco de informações legais ou de créditos (canto direito ou junto ao copyright). Largura de 240 a 320 px (padrão: 280 px).
- **Mobile (até 767 px):** no fim do rodapé, centralizado, antes da linha de copyright, com 200 a 240 px (padrão: 220 px).
- **Peso visual:** igual ao do logo do grupo do cliente, nunca maior que o logo principal do cliente.
- **Respiro:** nada encostado no selo; no mínimo 24 px de botões flutuantes (chat, WhatsApp, cookies).
- **Fundo:** funciona em rodapé claro ou escuro. Evite fundos com imagem ou padrão atrás do selo.

## Não fazer
1. Esticar, distorcer, cortar ou mudar a proporção (2,37 × 1).
2. Recolorir, aplicar filtros, sombras, bordas, opacidade ou `mix-blend-mode`.
3. Tirar a moldura ou trocar textos, versão (CDS-AI v1.0) ou ano.
4. Usar maior que o logo do cliente, colado em outro selo ou dentro de botão.
5. Editar o `chosing-selo.js` ou trocar por imagem, print ou recriação em CSS/SVG.
6. Usar em produto que a CHOSING não construiu ou não opera.

## O componente já cuida de
- Acessibilidade: `role="img"` e texto alternativo; o link externo leva o `aria-label`.
- `prefers-reduced-motion`: fica parado num ângulo que mostra o holográfico.
- Performance: só anima quando está visível na tela e para com a aba em segundo plano.
- Interação: inclina seguindo o cursor sobre o selo e balança devagar quando ninguém mexe.

## Verificação antes de entregar
1. Abra o site em 1440, 1280, 768, 390 e 360 px de largura: o selo aparece inteiro, sem scroll horizontal (`document.documentElement.scrollWidth === clientWidth`).
2. Console sem erros novos.
3. O link abre a página do selo em nova aba, e o foco por teclado mostra o contorno.
4. Em rodapé claro e escuro, o selo fica legível, sem nada sobreposto.
5. Lighthouse mobile sem queda de Performance ou Acessibilidade em relação a antes.

No resumo final, informe: onde o arquivo foi colocado, em qual componente o selo entrou, a URL usada no link (ou que ficou o placeholder) e prints do rodapé no desktop e no mobile.
