# STORY-01: Setup do Projeto e Componentes Globais

## 📝 Contexto
Criar a estrutura base de arquivos, configurar CDNs base (Tailwind, GSAP, Google Fonts, FontShare), formatar as variáveis CSS com a paleta oficial, e implementar os trechos de blocos globais (Navbar, Footer, Modais) presentes em todas as telas.

## 🛠️ Escopo Técnico
- Estrutura de pastas raiz (`css/`, `js/`, `assets/images`)
- Criação arquivo CSS mestre e inicialização das definições `:root`
- `index.html`, `sobre.html`, `planos.html`, `faq.html`, `contato.html` contendo boilerplates e metatags.
- Componente `Navbar`: Menu hamburger funcional e CSS de fixação (blur backdrop). 
- Componente `Footer`: 3 colunas base para links e créditos.
- LGPD `Cookie Consent`: Popup inferior com manipulador de persistência no `localStorage`.
- GTM Container Base / Scripts de Setup e `vercel.json` simplificado para caching estático.

## 🤖 Pipeline de Execução
- **Atuação Direta:** `@dev` (Dex)
- **Quality Gate:** `@qa`

## 🔍 CodeRabbit Integration
- [ ] Validar document typing Semantic HTML5 (header, nav, main, footer).
- [ ] Analisar sintaxe de injeção dos CDNs verificando preconnect.
- [ ] Reprovar CSS inline pesado; reforçar TailwindUtility/RootVars.

## ✅ Critérios de Aceite (AC)
- [ ] Todas as 5 páginas HTML devem ser renderizáveis com o esqueleto base de navegação e footer acoplados.
- [ ] A tag root de CSS contém a paleta de cores documentada (primary, accent, success).
- [ ] Mobile/Desktop Navbar se adapta fluídamente. Em mobile vira modal full e fecha ao tocar num link.
- [ ] Widget do WhatsApp injetado globalmente e grudado na base inferior contendo a syntax base da API da rede.
- [ ] Banner de Cookies aparece de baixo pra cima e grava flag definitiva local após aceite do User, engatilhando Analytics pós-ok.
