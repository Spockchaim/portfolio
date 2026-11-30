# 🚀 Portfólio Professional SPA - Pedro Chaim

Este repositório contém o portfólio acadêmico e profissional de **Pedro Chaim**, desenvolvido como uma Landing Page Single Page Application (SPA) moderna, de alta performance e totalmente responsiva.

👉 **Veja online:** [spockchaim.github.io/portfolio](https://spockchaim.github.io/portfolio/)

---

## 📋 Sobre o Projeto

O objetivo deste projeto é apresentar as competências técnicas, projetos, formação acadêmica e participação em eventos de Pedro Chaim em um layout moderno, futurista e elegante. 

Diferente de portfólios estáticos tradicionais, esta aplicação foi estruturada como um **SPA dinâmico client-side**, onde todas as informações de projetos, habilidades e certificados são gerenciadas através de um arquivo de dados estruturado em JavaScript (`script.js`). Isso garante carregamento instantâneo, separação de dados e facilidade de manutenção.

### ✨ Principais Recursos Visuais & UX

- **Identidade Editorial (Papel & Tinta / Grafite Fosco):** Tema claro editorial (`#F6F4EF` + terracota `#B8421B`) com alternância para tema escuro grafite fosco (`#111214`), tipografia `Newsreader` + `Plus Jakarta Sans` + `JetBrains Mono`.
- **Modais, Tooltips & Lightbox:** Modal completo de projetos (*Desafio / Solução / Participação* + *Hard e Soft Skills*), tooltips flutuantes nas tecnologias, filtros por área e lightbox fullscreen para fotos de eventos.
- **Conteúdo Dinâmico:** Habilidades, projetos (do 1º ao 3º semestre da FATEC-SJC), certificados e eventos renderizados dinamicamente a partir de `script.js`.
- **Navegação Inteligente:** Cabeçalho fixo que destaca automaticamente a seção ativa conforme o scroll (`IntersectionObserver`).
- **Responsividade Total:** Adaptado para dispositivos móveis, tablets e telas widescreen, com menu mobile (hambúrguer).
- **Sem Dependência de Servidor:** Funciona 100% no navegador (client-side), publicado direto no GitHub Pages.

---

## 🛠️ Stack Tecnológica

- **Estruturação:** HTML5 Semântico para SEO avançado.
- **Estilização:** Vanilla CSS3 avançado (Flexbox, Grid, Variáveis CSS, Backdrop Blur, Keyframes).
- **Lógica & Renderização:** JavaScript (ES6+) moderno para manipulação de DOM e animações por IntersectionObserver.
- **Ícones:** Bootstrap Icons e Devicon (para logotipos de tecnologias).
- **Tipografia:** Plus Jakarta Sans & Outfit (Google Fonts).

---

## 📂 Estrutura do Repositório

```text
.
├── docs/                                   # Todos os documentos e ativos estáticos
│   ├── curriculo/
│   │   └── pedro-chaim-cv.pdf
│   ├── certificados/
│   │   ├── scrum-fgv.pdf
│   │   └── escola-de-inovadores-cps.pdf
│   └── imagens/
│       ├── perfil/
│       │   └── pedro-chaim.jpeg
│       └── eventos/
│           ├── python-brasil-2025.jpg
│           ├── maratona-fatec-sjc.jpeg
│           ├── pyday-sjc-01.jpeg
│           └── pyday-sjc-02.jpeg
├── index.html                              # Estrutura principal da Landing Page
├── script.js                               # Renderização dinâmica, dados do portfólio e animações
├── style.css                               # Estilos globais, design tokens e responsividade
└── README.md                               # Documentação do projeto
```

---

## 🚀 Como Executar Localmente

Como o projeto é um SPA client-side sem necessidade de backend, executá-lo é extremamente simples:

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/Spockchaim/portfolio.git
   cd portfolio
   ```

2. **Abra no Navegador:**
   - Basta abrir o arquivo `index.html` diretamente em qualquer navegador moderno.
   - *Alternativa sugerida (VS Code):* Utilize a extensão **Live Server** para rodar com live-reload local.

---

## 👤 Autor

**Pedro Chaim**  
Engenheiro de Software em Formação - FATEC São José dos Campos (2025 - 2028)

- **LinkedIn:** [pedrochaim](https://www.linkedin.com/in/pedrochaim/)
- **GitHub:** [@Spockchaim](https://github.com/Spockchaim)
- **E-mail:** pedro.chaim@outlook.com
- **WhatsApp:** [+55 (12) 99158-3694](https://wa.me/5512991583694)
