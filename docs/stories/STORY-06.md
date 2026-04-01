# STORY-06: Página Planos/Investimento

## 📝 Contexto
Seção comparativa transacional. Necessita transmitir exatidão e segurança orçamentária para rebaixar medos de expansão financeira do prospect. Uso tático de checkmarks verdes, espaçamento amplo, numerais focados e gatilho cognitivo visual de contraste analítico (Grid View).

## 🛠️ Escopo Técnico
- Construção de Área Resumo "Inclusos em Ambas Franquias" utilizando lists com tick-icons SVG acoplados.
- Seção Pricing Cards (Cards de Preço) englobando Plano Essencial vs Plano Premium, demarcando espaços para injeção de Placeholders.
- **Data-Table**: Tabela de Comparação customizada ou CSS Grid estrito `div` mapping features lado a lado (ex: Capacidade vs Modelo A vs Modelo B).
- Javascript acrílico para disparo de evento Analytics custom `planos_view`.

## 🤖 Pipeline de Execução
- **Atuação Direta:** `@dev` (Dex)
- **Quality Gate:** `@ux-design-expert`

## 🔍 CodeRabbit Integration
- [ ] Inspecionar técnicas de Layout Table ou Breakouts Grid em smartphones. É vital que dados de celula não vagem na Viewport nem colapsem texto (`word-break`).

## ✅ Critérios de Aceite (AC)
- [ ] Checklist dos pontos base limpos graficamente com tipografia legível.
- [ ] 2 Blocos de Pricing Cards visualmente bem divididos (Highlight Shadow opcional sobre o Container Boulevard recomendável).
- [ ] Na visão de celulares (Smartphones) a Grid/Table ou tem overflow (swipe para escorrer colunas extras horizontalmente) ou esmaga-se ordenadamente sem quebra as colunas comparativas.
- [ ] Disparo de métrica Page/Planos no datalayer sem necessidade do usuario interagir, disparam em Window Load se no link adequado.
