# STORY-09: Animações GSAP + Polish Final

## 📝 Contexto
Fase de Lapidação extrema da fluidez estótica global. GSAP dominará a injeção em eixos X e Y enquanto views entram na tela forçando retenção ocular do "Premium Feel".

## 🛠️ Escopo Técnico
- Globalização arquivo `js/animations.js`: Identificar blocos que contenham classe helper padrão (Ex: `.fade-up-gsap`) para instanciar loopings de array atrelando o trigger do "ScrollTrigger" baseando o Start no "top 80% bottom" target.
- Hover Effects massivos em blocos `div` clicáveis (Transform scales) nos arquivos CSS nativos atrelados aos breakpoints `@media (hover: hover)`.
- Revisão global de Layout Shifts e Otimização local de assets (uso massivo das classes Tailwind w-full object-cover onde cabíveis).
- Injeção das properties CSS `smooth-behavior` raiz global, mas com overrides do custom offset navbar margin caso possua bug na âncora linkada.

## 🤖 Pipeline de Execução
- **Atuação Direta:** `@dev` (Dex)
- **Quality Gate:** `@ux-design-expert`

## 🔍 CodeRabbit Integration
- [ ] Validação severa do payload library injectado do CDN GSAP. Preferencialmente acionar o arquivo JS na quebra natural defer body e iniciar via `window.addEventListener('load')` permitindo HTML ser printado nativamente primeiro sem saltos bruscos.

## ✅ Critérios de Aceite (AC)
- [ ] Todos blocos descendo página abaixo na aba "Home" e "Sobre" acionam efeito "Fade-Up" translado suave assim que cruzam porção da Viewport.
- [ ] Não há Stutterings (engasgos de CPU/Frame Drop). Efeitos pesados devem atrelar o root engine GSAP forçando `translate3d / will-change` ou `force3D:true`.
- [ ] Interação visual responsiva do cursor: links mostram reatividade ao sobrevoo dos Mouses;
- [ ] Passagem limpa no framework Lighthouse da Aba Perfomance em modo Mobile contendo range igual ou superior a [ 90 / 100 ].
