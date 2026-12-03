# Convencoes de Design · AcciYou Construção Civil

## Design

- Estilo: profissional, robusto, moderno; nunca dashboard generico ou layout denso.
- Referencia: construtora premium (fotos grandes, tipografia forte, espaco generoso, neutros + acento).
- Tema claro apenas. Web responsivo mobile-first (390px e 1280px). WCAG AA.
- Icones: outline (Lucide). Alvos de toque >= 44px.
- Motion apenas para confirmacoes.

## Paleta de Cores (tokens)

- text: #1A1A1A
- text-muted: #5A5A5A
- text-placeholder: #9A9A9A
- text-disabled: #BFBFBF
- on-dark: #FFFFFF
- on-dark-muted: #E5E5E5
- surface: #FFFFFF
- fill-1: #F4F4F2
- fill-2: #EAEAE6
- border: #D9D9D4
- border-hover: #BFBFBF
- divider: #EFEFEA
- tint-hover: #1E3A5F14
- tint-hover-soft: #1E3A5F0A
- tint-selected: #1E3A5F1F
- tint-pressed: #1E3A5F29
- primary: #1E3A5F
- primary-hover: #17304D
- primary-pressed: #0F2238
- focus: #1E3A5F
- overlay: #00000080
- shadow: #00000014
- shadow-strong: #00000029
- success: #2F7D32 / bg #E8F3E9 / text #1E5A24 / strong #25661E
- warn: #B45309 / bg #FEF3C7 / text #92400E / strong #B45309
- danger: #B91C1C / bg #FEE2E2 / text #991B1B / strong #B91C1C

## Tipografia

- Fonte: Inter (assumed).
- Escala: display 40px, title 28px, title-sm 22px, body 16px, body-sm 14px, small 12px.
- Line heights: display 1.2, title 1.3, title-sm 1.36, body 1.5, body-sm 1.43, small 1.33.

## Espacamento (base 4px)

- space-1: 4px, space-2: 8px, space-3: 12px, space-4: 16px, space-6: 24px, space-8: 32px, space-12: 48px, space-16: 64px.

## Radius

- Todos os cantos curvos: 4px. Circulos (avatares/badges): full (9999px).

## Sombras

- Apenas elementos flutuantes (menus, popovers, dialogs, toasts, cards).
- shadow: #00000014; shadow-strong: #00000029.

## Bibliotecas

- Fontes: Google Fonts (Inter).
- Icones: Lucide (outline).
- Imagens: Unsplash (contexto africano) via stock do pen.dev.
- Animacoes: WOW.js (reveal on scroll). Usar o CDN do pacote oficial `wow.js` 1.2.1: `https://cdn.jsdelivr.net/npm/wow.js@1.2.1/dist/wow.min.js` e o Animate.css: `https://cdn.jsdelivr.net/npm/animate.css@4.1.1/animate.min.css`. Inicializar com `new WOW().init();`. Classes: `wow` + animacao (`fadeInUp` para textos/cards, `bounceIn` para titulos de secao, `fadeInLeft`/`fadeInRight` para blocos divididos). Atributos: `data-wow-duration`, `data-wow-delay`, `data-wow-offset`, `data-wow-iteration`. Stagger de entrada: `0.3s`, `0.5s`, `0.7s`, `0.9s` (hero 0.3/0.6/0.9). Configuracao padrao: `boxClass: 'wow'`, `animateClass: 'animated'`, `mobile: true`.


## Animacoes

- Duracoes: quick 150ms, fast 250ms, medium 350ms.
- Easing: ease-out. Abertura mais lenta que fechamento.
- Hover: apenas escurece borda ou tint suave; nunca muda peso da fonte.
- Loading mantem tamanho exato do elemento.
- Focus ring apenas por teclado.
- Mobile menu dropdown: slide-down + fade-in, 200ms ease-out; backdrop fade 150ms. Fechamento mais rápido (150ms).
