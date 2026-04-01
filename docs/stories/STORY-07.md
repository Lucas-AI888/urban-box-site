# STORY-07: Página FAQ

## 📝 Contexto
Banco dinâmico de respostas sanando abjeções diretas. Para não alongar verticalmente a tela e gerar cansaço, o uso do artefato UI Acordeão (Disclosure) é central no escopo de tela, agregando valor de SEO via Structured Data.

## 🛠️ Escopo Técnico
- Mapeamento das listas em seções semânticas (`Investimento`, `Negócio`, `Estrutura`).
- Lógica acopladora `js/faq.js`. Ouve eventos clicks nos Summaries/Headers do Acordeão mudando estado interno em conjunto das classes CSS limitadoras (`max-height transition`).
- Script `<script type="application/ld+json">` dinâmico contido nas regras `FAQPage`.
- Tagging local `faq_expand` rastreando a categoria/pergunta manipulada.

## 🤖 Pipeline de Execução
- **Atuação Direta:** `@dev` (Dex)
- **Quality Gate:** `@qa`

## 🔍 CodeRabbit Integration
- [ ] Verificação em JSON-LD Validator embutido ou parser JSON syntax para aspas escapar.
- [ ] Revisão do DOM mutator de JS se não vaza evento e gera listeners infinitos sobre o mesmo objeto.

## ✅ Critérios de Aceite (AC)
- [ ] Cada FAQ Box é independente. Clicar e re-clicar na área respectiva farpa e retrai sua folha fluídamente (Transitions com CSS Grid/Max-Height + opacity fade preferencial).
- [ ] Ao abrir Foco Box 'B', a Box 'A' caso aberta, contrairá para manter altura vertical administrável do scroll.
- [ ] O GTM Log DataLayer injeta e enfileira `event: faq_expand` carregando junto um object child `faq_topic` pra indicar a string de alvo expandido aos PMs.
- [ ] Header de documento injetando marcação SEO que indexa Google Q&A na SERP search base.
