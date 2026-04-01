# STORY-10: GTM/GA4 + Deploy Base

## 📝 Contexto
Amarração final, testes de integração de fluxo de Tagging de Marketing de alta precisão e parametrização do hosting enviando as chaves pro Vercel via repasse de code push.

## 🛠️ Escopo Técnico
- Checagem Unitária/Lógica nas classes de Datapush. Refatorar disparos duplicados ou nulos em views onde scripts colapsam.
- Teste real na flag `LocalStorage (cookie_consent = true/false)`. O GTM base wrapper tem um "IF" gatekeeper antes de inicializar as sub-injections do TagManager head link.
- Validação técnica do manifest `vercel.json` (Expondo as Security Headers (X-Frame, X-Content, Strict-Transport-Security)).
- Arquivo `README.md` estipulando uso bruto local, Live Links provisórios, e avisos operacionais. 
- Disparo base do push via repo remote.

## 🤖 Pipeline de Execução
- **Atuação Direta:** `@devops` (Gage / Dev)
- **Quality Gate:** `@sm` (Master)

## 🔍 CodeRabbit Integration
- [ ] Análise vitalística do `vercel.json` de cache headers.
- [ ] Verificar brechas do `cookie.js` engolindo restrições nativas.

## ✅ Critérios de Aceite (AC)
- [ ] Vercel JSON não contem Erros Format / Linter (Chaves/Quotes de Javascript Object limpas).
- [ ] O Tracking global `dataLayer.push` se recusa a atirar objetos do marketing/GTM ou instanciar library tracking *a menos* que variável de ambiente Consentimento possua o check. 
- [ ] Botões CTAs, Acordeões (Faq_Expand), Submits em Contact-Forms, e cliques do WhatsApp estão 100% monitoráveis.
- [ ] Commit e Push final subindo código íntegro, limpo para master track. README com guia preenchido.
