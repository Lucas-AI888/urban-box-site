# Arquitetura Técnica: Site Institucional Urban Box

## 1. Visão Geral
Este documento descreve a arquitetura técnica, as escolhas de stack, a estrutura de pastas e as diretrizes de desenvolvimento para o projeto de criação do site institucional multipágina da Urban Box, visando conversão, alta performance (LCP baixo) e percepção de marca premium.

## 2. Diagrama de Componentes

```mermaid
graph TD
    %% Nós principais
    User((Usuário / Browser))
    CDN[CDN / Vercel Edge]
    GTM[Google Tag Manager]
    GA4[Google Analytics 4]
    WhatsApp[WhatsApp Comercial]
    
    %% Estrutura de páginas
    subgraph "Frontend Estático (Vercel)"
        Home[index.html]
        Sobre[sobre.html]
        Planos[planos.html]
        FAQ[faq.html]
        Contato[contato.html]
        
        %% Componentes globais
        subgraph "Componentes Globais (JS/CSS)"
            Navbar[Navbar Sticky]
            Footer[Footer Global]
            FloatingWpp[Botão WhatsApp Flutuante]
            CookieBanner[Banner LGPD]
        end
    end
    
    %% Conexões
    User -->|Acessa| CDN
    CDN -->|Entrega Páginas| Home
    CDN -->|Entrega Páginas| Sobre
    CDN -->|Entrega Páginas| Planos
    CDN -->|Entrega Páginas| FAQ
    CDN -->|Entrega Páginas| Contato
    
    %% Interações
    CookieBanner -.->|Salva preferência| LocalStorage[(Local Storage)]
    CookieBanner -->|Libera evento se aceito| GTM
    GTM -->|Dispara tags| GA4
    
    FloatingWpp -->|Redireciona| WhatsApp
    Contato -->|Envia Formulário Formatado| WhatsApp
    
    %% Dependências Externas
    Home -.->|Load CDN| GSAP[GSAP + ScrollTrigger CDN]
    Home -.->|Load CDN| Tailwind[TailwindCSS CDN]
```

## 3. Decisões Técnicas e Justificativas

- **Arquitetura Estática (MPA) baseada em HTML5 Semântico:** 
  *Justificativa:* Sendo um site institucional curto de 5 páginas focado intensamente em SEO, a abordagem clássica de múltiplos arquivos `.html` servidos diretamente via CDN é a mais eficiente. Remove tempo de JavaScript hydration, diminuindo drasticamente os tempos do *First Contentful Paint (FCP)* e peso da página comparado a criar complexidades com frameworks pesados como React se não teremos estados complexos.

- **Estilização com TailwindCSS (CDN-Target):** 
  *Justificativa:* O foco utilitário traz imensa agilidade na criação das páginas direto na tag HTML. Como estenderemos as cores da Urban Box (Verdes e Laranjas) na configuração sem build, garantimos consistência global.

- **Vanilla JS para Hooks Lógicos:**
  *Justificativa:* Para componentes como Menu Hamburguer, Acordeões (FAQ) e controle do LocalStorage (Banner LGPD), o vanilla JS é extremamente leve em termos de Main Thread execution. 

- **GSAP + ScrollTrigger para Efeitos Premium:**
  *Justificativa:* O design precisa irradiar o tom de investimento de "alto ticket". Animações engessadas não passam essa credibilidade. GSAP entrega performance (60fps limitados com GPU acceleration em transições 3D ou opacidades) com uma sintaxe muito melhor que vanilla Scroll Observers.

- **Hospedagem e CI/CD via Vercel:**
  *Justificativa:* Implantação *zero-config* e imediata. Possibilidade nativa de conectar branch do GitHub (`main`) atrelada ao proxy Vercel Edge Cache. 

## 4. Padrões de Código

- Arquivos nomeados em `kebab-case`.
- Separação extrema de dependências do DOM: Arquivos JS divididos com exata responsabilidade. (ex: não inflar o `main.js` com instâncias de GSAP e sim utilizar o `animations.js`).
- Scripts críticos para SEO / Tracking (GTM) inicializam no topo do body. Scripts de bloqueio de visual (Tailwind) no head. JS Lógico no fechamento `</body>` assincronamente (defer) para evitar bloqueio da renderização (Render Blocking).
- SEO: Emprego estrito de tags `<main>`, `<section>`, `<article>`, `<nav>`, garantindo um `<h1>` único por `.html`.

## 5. Estrutura de Arquivos Final

```text
urban-box-site/
├── index.html              # Home principal (Hero, CTA, Estatísticas)
├── sobre.html              # História, Missão e Visão
├── planos.html             # Comparativo de Showroom vs Container
├── faq.html                # Lista de sanção de dúvidas com accordions
├── contato.html            # Área para preenchimento de formulário de lead
├── css/
│   └── styles.css          # Variáveis raiz, overloads e fonts config
├── js/
│   ├── main.js             # Globais: Mobile Menu Navbar, URL check de active class
│   ├── animations.js       # Registro do GSAP Plugin e micro-animations
│   ├── form.js             # Regex, client-side validation, e API url redirect
│   ├── faq.js              # Expansão/contração da div container de respostas
│   ├── counter.js          # IntersectionObserver controlando count-up de métricas
│   └── cookie-consent.js   # Gatilho inicial LGPD localStorage flag -> GTM trigger
├── assets/
│   ├── images/             # Content (renders de produtos) e Logos
│   └── fonts/              # Se houver migração do CDN para local futuramente
├── .gitignore
├── README.md               # Instruções de operação local
└── vercel.json             # Headers configuration para cache agressivo e re-routes
```

## 6. Dependências e CDNs 

- **Tipografia:** Elementos de texto de alto impacto em "Clash Display" carregados via API FontShare. Textos de leitura suave e legíveis com "DM Sans" via Google Fonts.
- **Folhas de Estilo (Framework):**
  - `<script src="https://cdn.tailwindcss.com"></script>` (O Tailwind será configurado no block de script do HTML estendendo em `tailwind.config` as cores da base de layout)
- **Engine Core GSAP:**
  - `<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>`
  - `<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>`

## 7. Fluxo de Dados: Captação de Leads (Contato)

Como não temos backend dinâmico (SQL/Servidor Node), contornamos o funil para ser finalizado via Atendimento (Whatsapp):

1. Usuário acessa `/contato` preenchendo todos os Selects (Capital, Experiência) da Urban Box.
2. O arquivo `form.js` avalia o block de inputs (e-mail sem caracteres inválidos, preenchimento requerido de campos base).
3. O Dispatcher JavaScript avisa o `dataLayer` (GTM) enviando o evendo de lead `form_submit`.
4. É montada uma URLEncoded contendo todos os dados do formulário formatados num bloco textual claro.
5. Usa-se API do WhatsApp Web/Mobile para abrir a janela comercial de chat redirecionado contendo o briefing transcrito:
   `https://api.whatsapp.com/send?phone=5541998087695&text=Olá! Me chamo {Nome}, cidade {Cidade}...`

## 8. Checklist de Qualidade Técnica 

- [ ] Cor predominante (Secundária: Verde `#2ECC71`) estabelecida em `:root` global e mapeada no config de cores primárias do theme tailwind via script.
- [ ] Fontes web contendo o protocolo explícito `font-display: swap`.
- [ ] Arquitetamento de Imagens exportadas como Modern formats (WebP/AVIF) sempre utilizando os atributos `loading="lazy"` (exceto no topo (hero)).
- [ ] Formulários HTML possuindo tags acessíveis associadas (`<label for="input">`).
- [ ] Configuração Schema.org JSON-LD presente na `<head>` de todas as páginas identificando o Organization type e link da Empresa "urbanbox.com.br".
- [ ] `z-index` flutuante do WhatsApp bem calçado para não colidir com o `footer` nem obstruir leitura dos cards na versão Mobile.
- [ ] Teste de contraste entre cores primárias verde vs fundo light atendendo requisitos AA+ no Acessibility Tracker do Lighthouse.
