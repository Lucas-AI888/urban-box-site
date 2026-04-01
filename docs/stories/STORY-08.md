# STORY-08: Página Contato

## 📝 Contexto
Extensão final da Homepage e refúgio direto para o acesso que busca apenas enviar os dados. A tela é simplificada a interface de formulário atrelada a contatos diretos fixos.

## 🛠️ Escopo Técnico
- Replicabilidade Funcional de Forms: Renderizar no HTML as exatas linhas base e regras do formulário construído no index (sem redigitar a validade do `js/form.js`, aproveitar seletor ID/Classe base).
- Estruturação de Grid Divisor: Div pai contendo dois pilares base. (Divisão Horizontal Desktop / Empilhamento Vertical em Mobile).
- Elementos `<address>` compondo Endereço comercial de Curitiba e blocos rápidos linkáveis para o Whats e Email contendo Ícones LineArts claros.

## 🤖 Pipeline de Execução
- **Atuação Direta:** `@dev` (Dex)
- **Quality Gate:** `@qa`

## 🔍 CodeRabbit Integration
- [ ] Checagem forte de Cross-Page Pollution em Javascript (O `form.js` dá NullReferenceError se carregado numa página que não possui form renderizado? Checar os checks de `.length` element exists antes das execuções).

## ✅ Critérios de Aceite (AC)
- [ ] Comportamento visual em desktop mantem as divisões de caixas harmonizadas perfeitamente ladeado sem distorção.
- [ ] Em mobile, quebra para Colunas. Infos de contato dispostas de preferência antes ou englobando o CTA principal do forms para facilidade leitura.
- [ ] Todos os links com mailto: / api.whatsapp presentes.
- [ ] Execução vital e reuso limpo sem bugs JavaScript do script manipulador de submissions que joga o lead pra Api e registra métrica `form_submit`.
