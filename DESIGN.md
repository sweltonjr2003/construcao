# DESIGN.md · AcciYou Construção Civil

> If this file and the code disagree, the code wins until the person decides. Note the conflict under Open questions.

## Product
Site institucional de construtora (AcciYou Construção Civil). Apresenta empresa, serviços, portfólio e capta leads/orçamentos. Público misto: clientes residenciais e comerciais/empresariais. Web responsivo mobile-first (390 px e 1280 px). Main job: solicitar orçamento/contato em poucos passos.

## Audience and voice
Clientes residenciais e empresas. Tom profissional, claro e acessível; sem jargão excessivo. Português (Angola); datas dd/mm, horários 18h30, dinheiro em kz (ex.: 30.000 kz).

## Mood
Words: profissional, robusto, moderno. Never like: dashboard genérico, layout denso, excesso de dados, cores neon.

## Brand
Logo: AcciYou Construção Civil (texto, assumed). Identidade nova proposta (assumed):
- Primary: #1E3A5F (navy)
- Accent: #C8A24A (bronze/dourado)
- Surfaces: #FFFFFF, #F4F4F2
- Text: #1A1A1A; muted #5A5A5A
- Font: Inter (assumed)
- Icon set: outline (Lucide)
Marcações "(assumed)" pendentes de aprovação.

## References
- Construtora premium (estilo Skanska) — take: fotos grandes, tipografia forte, espaço generoso, cores neutras + um acento; avoid: excesso de texto, layout denso.

## Constraints
Web responsivo mobile-first (390 px e 1280 px). Tema claro apenas. WCAG AA, texto legível, alvos de toque ≥44 px. Ícones outline (Lucide). Motion apenas para confirmações.

## Decisions log
- 2026-11-30 — Nova identidade proposta (assumed) — substitui paleta laranja anterior por navy + bronze.
- 2026-11-30 — Referência premium (Skanska-like) — define fotos grandes e espaço generoso.
- 2026-11-30 — Português (Portugal) — formatos locais definidos.

- 2026-11-30 — Fundações criadas no .pen (tokens navy/bronze, Inter) — aprovadas.
- 2026-11-30 — Componentes Button (Primary/Secondary/Text/Danger) e Card/Service criados com estados.
- 2026-11-30 — Home · Landing · Default desenhada (header, hero, stats, serviços, sobre, CTA, footer).
## Open questions
- Aprovar cores/fontes propostas ou ajustar.
- Logo final (arquivo) a definir.
- Conteúdo/imagens reais do portfólio a fornecer.
