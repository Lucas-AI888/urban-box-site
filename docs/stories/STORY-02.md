# STORY-02: Página Home — Seções Hero + Dados do Mercado

## 📝 Contexto
A primeira zona de conversão do visitante ("above the fold") deve atrair pelo design minimalista atrelado a copy de investimento. A sessão inferior comprovará o modelo através de métricas aquecendo a consideração de negócio.

## 🛠️ Escopo Técnico
- **Fullpage Hero:**
  - Imagem/Cover atraente com overlay de degrader dark.
  - Heading tipográfico (Clash Display) pesada: "Tenha seu próprio mercado autônomo em condomínios"
  - Dupla de CTAs "Quero ser um franqueado" (Gatilho Form) vs "Conheça o Modelo" (Gatilho Scroll de Exploração).
- **Barra Estatística / Stats:**
  - Container distribuído grid de cards (4 items).
  - Lógica base em `js/counter.js` empregando Intersection Observer para acionar a troca gradual (Count-up / Odometer Effect) de `0` à target value exata (ex: 53.5).
- **Core de Rastreamento (Layer):**
  - Implementar script nos botões forçando array push (evento "cta_click") antes de fazer smooth scroll âncora `href="#section"`.

## 🤖 Pipeline de Execução
- **Atuação Direta:** `@dev` (Dex)
- **Quality Gate:** `@qa`

## 🔍 CodeRabbit Integration
- [ ] Validar a limitação de CPU dos SetInterval() counters no file JS de estatísticas.
- [ ] Aprovar LCP da img do Hero verificando fetch prioritiy attributes.

## ✅ Critérios de Aceite (AC)
- [ ] Topo da página 100% otimizado para não ocorrer deslocamento (CLS=0). Background renderiza fluido.
- [ ] Scroll Behavior Smooth via links e CTAs funcionando perfeitamente âncorando nas zonas certas do ID da page.
- [ ] Componente Contador só inicia a contagem métrica se o usuário fizer viewport no elemento (Intersecting == true).
- [ ] Logs do `dataLayer` em console registrando perfeitamente o clique em "Quero ser franqueado".
