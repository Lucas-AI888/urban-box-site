# Product Requirements Document (PRD) - Urban Box Site Institucional

## 1. Visão Geral
A Urban Market Company, líder em Curitiba em minimercados autônomos para condomínios residenciais, está criando a **Urban Box**, sua marca braço franqueador. Este projeto foca na criação de um site institucional de 5 páginas com o objetivo de servir como principal ativo digital para atração e conversão de potenciais franqueados, funcionando como uma vitrine dos modelos de franquia e uma esteira eficiente de captação de leads.

- **Objetivo Primário:** Captar leads e conversas via WhatsApp/Telefone de empreendedores e investidores.
- **Objetivo Secundário:** Posicionar a Urban Box como referência sólida (design premium, argumentos de mercado fortes) no segmento de lojas autônomas 24h.

## 2. Personas Mapeadas

### Persona 1: O Empreendedor em Busca de Segurança (Carlos, 42 anos)
- **Perfil:** Possui pequenas economias ou está em transição de carreira, buscando investir ou montar seu próprio negócio com menor risco.
- **Dores:** Tem receio da complexidade tradicional do varejo (gerenciar dezenas de CLT, passivos trabalhistas, horários engessados).
- **Motivações:** Deseja empreender com suporte total da franqueadora, gostando de investir em tecnologia (modelo autônomo e de prateleira) em troca de simplicidade de gestão.

### Persona 2: A Investidora / Rentista Passiva (Fernanda, 35 anos)
- **Perfil:** Executiva e investidora de perfil analítico, de olho em modelos reais que deem bom "payback".
- **Dores:** Não possui tempo para a parte "braçal" do negócio (limpeza, compra de estoque, gôndolas). 
- **Motivações:** Modelo "trabalho zero", atraída por dados provando crescimento de 53,5% no setor de condomínios contra a recuada de supermercados padrão.

### Persona 3: O Síndico ou Gestor de Condomínio (Roberto, 50 anos)
- **Perfil:** Administrador terceirizado ou advogado atuando como condomínio em blocos gigantes.
- **Dores:** Cansado de obras intermináveis, sujeira, ou rateio/mensalidades para entregar comodidades.
- **Motivações:** Modelo que não mexe na estrutura, container (15m²) já chega pronto. Agrega valor imediato aos moradores.

## 3. Requisitos do Sistema

### 3.1 Requisitos Funcionais (RF)
- **RF01 - Captação de Contato:** Formulário completo na página `/contato` que aceite Nome, Email, Telefone, Cidade/Estado, Select Escolaridade/Experiência com Franquias, Select de Capital Disponível.
- **RF02 - Redirecionamento WhatsApp:** Botão de WhatsApp Flutuante constante, contendo link dinâmico da API enviando mensagem padronizada no clique.
- **RF03 - Navegação e Estrutura:** O site terá rotas nas páginas: `Home`, `Sobre`, `Planos e Investimento`, `FAQ`, e `Contato`.
- **RF04 - Apresentação (Carrossel / Table):** Área comparativa do Container Boulevard (15m², focado em parte externa) vs Showroom Boulevard (4m², parte interna). 
- **RF05 - Cookie Consent (LGPD):** Implementação de um banner visual avisando sobre o uso de dados que grave o consentimento em `localStorage` antes da ativação do Pixel de anúncios ou GA.
- **RF06 - Integração Analytics:** Todo script GTM da tag `<body>` ou `<head>` precisa carregar.

### 3.2 Requisitos Não-Funcionais (RNF)
- **RNF01 - Tech Stack:** Arquitetura limpa: HTML semântico, CSS/JS servido cruamente com framework TailwindCSS injetado via CDN apenas se necessário, Vanilla Js para controle simples.
- **RNF02 - UI/UX Premium com GSAP:** O site exigirá GSAP Library para transições e fade-ups no scroll (ScrollTrigger) passando credibilidade premium corporativa. 
- **RNF03 - Responsividade:** Mobile-first logic, devendo se encaixar de iPhones básicos ou menores (< 390px) aos desktops maiores (> 1440px). 
- **RNF04 - Deploy:** Hospedagem na Vercel puxando trigger no main do repositório no GitHub para CI/CD automático.

## 4. User Stories & Critérios de Aceite

| Epic | User Story | Critérios de Aceite (AC) |
|---|----|----|
| **Navegação (Home)** | Como investidor no celular, quero que o menu contenha um ícone "hamburguer" que abre um overlay em tela cheia com todos os links. | 1. Ícone hamburguer que responde a cliques alterando seu estado (virando "X"). <br> 2. O painel sobrepõe 100% da tela (z-index adequado) travando o corpo do background de scroll. |
| **Conversão (Form)** | Como visitante, quero inserir meus dados no formulário sem travas visuais para demonstrar interesse com a franquia Urban Box. | 1. O formulário deve possuir required native fallback. <br> 2. Validação simples de e-mail (regex `/^[^@]+@[^@]+\.[^@]+$/`). <br> 3. Os selects (Experiência, Capital) devem ter o primeiro `<option>` disable hidden. |
| **Efeitos / Experiência** | Como visitante do perfil executivo, desejo ser impactado pelo storytelling dos números de mercado, e as telas devem escorregar lindamente à medida que eu leio. | 1. Uso do CDN do GSAP no header/footer. <br> 2. Cards de `dados do Mercado (53%)` com o efeito count-up associado ao FadeUp no scroll de alcance. |
| **WhatsApp Direct** | Como Lead muito interessado, quero clicar no Logo do Whatsapp verde que me segue na tela e ser redirecionado para o app conversando com a equipe. | 1. Floating-btn sempre fixado em bottom-right (`bottom: 24px; right: 24px`). <br> 2. Ao ser clicado gera `target="_blank"` para `https://wa.me/5541998087695?text=Olá`. |
