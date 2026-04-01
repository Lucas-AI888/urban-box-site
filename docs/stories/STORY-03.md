# STORY-03: Página Home — Seções Como Funciona + Diferenciais

## 📝 Contexto
As próximas faixas da Home objetivam descrever a dinâmica fluida do negócio (3 estágios) e os valores implícitos da franqueadora visando combater as dores das personas mapeadas (Síndicos x Investidores).

## 🛠️ Escopo Técnico
- **Stepper "Simples e Lucrativo"**:
  - Bloco em grid listando 3 blocos ilustrativos com breve sub-texto.
  - Finaliza na call to action que deve redirecionar/scrolling para base `planos.html`.
- **Diferenciais Grid**:
  - Header: "Por que a Urban Box?"
  - Array grid para exibir os 6 cards (sem reformas, completo, etc).
  - Ícones flexibilizados (preferência SVG in-line com cor Accent do CSS Variables).
- **GSAP Prep:**
  - Incorporar as classes como `reveal-item` nestes elementos para engate com o roteiro de animação futuro, aplicando pequenos transform.

## 🤖 Pipeline de Execução
- **Atuação Direta:** `@dev` (Dex)
- **Quality Gate:** `@qa`

## 🔍 CodeRabbit Integration
- [ ] Codebase de DOM Check - Avaliar repetição de classes Tailwind, solicitar components ou `@apply` (opcional).

## ✅ Critérios de Aceite (AC)
- [ ] Componente de Passo a Passo flex-direction row (Desktop) se reorientando em Column no Breakpoint Mobile mantendo setas/conectivos se existirem.
- [ ] Grid de Diferenciais assumindo `grid-cols-3` telas normais, e formatando a uma torre única (`grid-cols-1`) em smartphones.
- [ ] Consistência de Ícones in-line acompanhando e alinhados centralmente.
- [ ] Hover State em Cards levantando e sombreando suavemente a Box (Feedback visual de click).
