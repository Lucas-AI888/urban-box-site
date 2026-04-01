# STORY-04: Página Home — Seções Modelos de Loja + Formulário

## 📝 Contexto
Culminação da jornada principal da Home. Uma amostragem do cardápio construtivo (Container vs Showroom plug&play) seguida imediatamente de captura intensiva do lead quente através de super forms integrados ao whats comercial.

## 🛠️ Escopo Técnico
- **Amostra de Modelos:**
  - Construir base descritiva e 2 grandes Box-Containers listando as Tags técnicas (`Interno`, `Externo`, `Climatizado`, `15m²`).
- **Formulário Complexo (`js/form.js`)**:
  - `Nome`, `Email`, `Celular`, `Local`.
  - Elementos `<select>` pre-estilizados usando caret nativo (Experiência, Faixa de Capital e Fonte de Chegada).
  - Interceptador JS com preventDefault contendo regex format validation para o input `email`.
  - Processo de formatação dos keys coletados engatilhando URI encoder base para disparo.
  - Injeção simultânea do payload `form_submit` em `window.dataLayer`.

## 🤖 Pipeline de Execução
- **Atuação Direta:** `@dev` (Dex)
- **Quality Gate:** `@qa`

## 🔍 CodeRabbit Integration
- [ ] Averiguar Cross Scripting em Forms: Inputs text/textarea devem possuir max-widths restritivos.
- [ ] API Endpoints check: Validar formatação do WA Link para que traços/espaços não quebrem a URL de redirect.

## ✅ Critérios de Aceite (AC)
- [ ] Validações nativas obrigam preenchimento, e e-mail sem @ acusam erro do browser.
- [ ] Desabilitar o botão de Submit momentaneamente "Enviando..." após um valid press, antes da action acontecer para evitar double fire triggers do GTM.
- [ ] Ao terminar todo o fluxo e submit válido, o usuário cai em target blank chat do numero comercial do Whats com o texto preparado do seu profile (ex: Estou interessado no modelo XYZ, moro em XYZ... Meu nome é XYZ).
- [ ] Container do formulário possui uma estética segura e atrativa ladeando um icone estático informacional de suporte/atendimento.
