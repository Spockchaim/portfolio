// Technology Tooltip Descriptions
const TECH_DESCRIPTIONS = {
  "React": "Biblioteca JavaScript para criar interfaces web reativas e componentizadas.",
  "React 19": "Biblioteca JavaScript para criar interfaces web reativas e componentizadas.",
  "TypeScript": "Superset do JavaScript com tipagem estática para código mais seguro e organizado.",
  "Tailwind CSS": "Framework CSS utility-first para estilização rápida e responsiva.",
  "Zod": "Biblioteca de validação e tipagem de dados/formulários em TypeScript.",
  "Vite": "Ferramenta de build ultrarrápida para projetos Front-End modernos.",
  "Bootstrap": "Framework CSS com componentes prontos e sistema de grid responsivo.",
  "Java": "Linguagem orientada a objetos amplamente usada em sistemas corporativos e APIs robustas.",
  "Java 21": "Linguagem orientada a objetos amplamente usada em sistemas corporativos e APIs robustas.",
  "Spring Boot": "Framework Java que acelera a criação de APIs REST e microsserviços.",
  "Spring Security": "Módulo do Spring para autenticação, autorização e proteção de APIs.",
  "Spring Data JPA": "Camada de acesso a dados que simplifica consultas e mapeamento ORM em Java.",
  "JWT": "Padrão de tokens assinados para autenticação stateless entre cliente e servidor.",
  "HATEOAS": "Padrão REST (nível 3) que inclui links de navegação nas respostas da API.",
  "Swagger": "Ferramenta OpenAPI para documentar e testar endpoints REST de forma interativa.",
  "Node.js": "Ambiente de execução JavaScript no servidor, ideal para APIs e serviços assíncronos.",
  "Express": "Framework minimalista de Node.js para roteamento e construção de APIs REST.",
  "Prisma ORM": "ORM moderno para TypeScript/Node.js com tipagem automática e migrations.",
  "Python": "Linguagem versátil muito usada em Back-End, automação, ciência de dados e IA.",
  "FastAPI": "Framework Python moderno e assíncrono para APIs REST de alta performance.",
  "Uvicorn": "Servidor ASGI leve e rápido usado para rodar aplicações Python como FastAPI.",
  "Flask": "Microframework Python leve e flexível para aplicações web e APIs.",
  "Pandas": "Biblioteca Python para manipulação, limpeza e análise de dados em tabelas.",
  "Plotly": "Biblioteca para criação de gráficos interativos e dashboards analíticos.",
  "DSPy": "Framework Python para estruturar e otimizar prompts e pipelines com LLMs.",
  "Gemma": "Família de modelos de linguagem (LLMs) abertos do Google executáveis localmente.",
  "Whisper": "Modelo de IA da OpenAI para transcrição automática de áudio em texto.",
  "Telegram Bot": "Interface conversacional integrada à API do Telegram para interação com usuários.",
  "RabbitMQ": "Broker de mensageria para comunicação assíncrona entre serviços via filas e eventos.",
  "Docker": "Plataforma de containers para empacotar e rodar aplicações de forma isolada e portável.",
  "PostgreSQL": "Banco de dados relacional open-source robusto e altamente escalável.",
  "MySQL": "Sistema gerenciador de banco de dados relacional amplamente utilizado na web.",
  "SQLite": "Banco de dados relacional leve e embutido em arquivo único, sem servidor dedicado.",
  "H2": "Banco de dados relacional em memória em Java, ideal para desenvolvimento e testes.",
  "Scrum": "Framework ágil para gestão de projetos com sprints, backlog e entregas incrementais."
};

function renderTechTag(tech) {
  const tip = TECH_DESCRIPTIONS[tech];
  return tip
    ? `<span class="tech-tag" data-tooltip="${tip.replace(/"/g, '&quot;')}">${tech}</span>`
    : `<span class="tech-tag">${tech}</span>`;
}

// Portfolio Data Object
const PORTFOLIO_DATA = {
  profile: {
    name: "Pedro Chaim",
    role: "Engenheiro de Software em Formação",
    subrole: "DSM @ FATEC São José dos Campos",
    bio: "Desde pequeno sou apaixonado por tecnologias e atualmente sou estudante de Desenvolvimento de Software Multiplataforma em busca de oportunidades na área de desenvolvimento de software ou análise de dados. Minha trajetória une a experiência analítica das áreas comercial e administrativa com o entusiasmo pela inovação tecnológica.",
    cvUrl: "docs/curriculo/pedro-chaim-cv.pdf"
  },
  skills: [
    {
      category: "Back-End, IA & Dados",
      icon: "bi bi-database",
      items: [
        { 
          name: "Java & Spring Boot (Security / JWT / JPA)", 
          level: "Em prática", 
          icon: "devicon-spring-plain",
          desc: "Usei Java (17/21) e Spring Boot na construção da API do JanoSys Log e no AutoBots, trabalhando com JPA, Spring Security, JWT, HATEOAS, Swagger e Maven."
        },
        { 
          name: "Python (FastAPI / Flask / IA & Dados)", 
          level: "Em prática", 
          icon: "devicon-python-plain",
          desc: "Já utilizei Python tanto para dados (Pandas e Plotly com bases do IBGE) quanto para APIs em Flask/FastAPI e experimentos de IA com DSPy, Gemma e Whisper."
        },
        { 
          name: "Node.js (Express & TypeScript)", 
          level: "Em prática", 
          icon: "devicon-nodejs-plain",
          desc: "Aplicado no Aerocode e nos microsserviços do CineBridge, montando rotas REST, serviços assíncronos e integração com banco relacional."
        },
        { 
          name: "SQL (PostgreSQL, MySQL, SQLite, H2) & Prisma", 
          level: "Em prática", 
          icon: "devicon-postgresql-plain",
          desc: "Modelagem de tabelas, consultas SQL, cargas em lote (batch insert), bancos separados por serviço no Docker e uso do Prisma ORM."
        },
        { 
          name: "Kotlin (Android)", 
          level: "Fundamentos", 
          icon: "devicon-kotlin-plain",
          desc: "Base de desenvolvimento mobile nativo para Android que estudei no curso profissionalizante do SENAI."
        }
      ]
    },
    {
      category: "Front-End & Interfaces",
      icon: "bi bi-layout-sidebar",
      items: [
        { 
          name: "React, Vite & Zod", 
          level: "Em prática", 
          icon: "devicon-react-original",
          desc: "Minha principal stack de Front-End nos projetos da faculdade (JanoSys Log, JanoSys Akaer e Aerocode), criando dashboards, componentes e validação com Zod."
        },
        { 
          name: "TypeScript", 
          level: "Em prática", 
          icon: "devicon-typescript-plain",
          desc: "Uso no dia a dia dos projetos em React e Node.js para manter o código tipado, organizado e menos sujeito a bugs bobos."
        },
        { 
          name: "JavaScript (ES6+)", 
          level: "Em prática", 
          icon: "devicon-javascript-plain",
          desc: "Manipulação de DOM, eventos, consumo de APIs REST com Fetch e lógica geral para web (incluindo este próprio portfólio em JS puro)."
        },
        { 
          name: "HTML5 & CSS3", 
          level: "Uso diário", 
          icon: "devicon-html5-plain",
          desc: "Marcação semântica, layouts responsivos com Flexbox/Grid, variáveis CSS e cuidado com acessibilidade."
        },
        { 
          name: "Tailwind CSS & Bootstrap", 
          level: "Uso diário", 
          icon: "devicon-tailwindcss-original",
          desc: "Tailwind CSS v4 aplicado no JanoSys Log e Bootstrap em projetos anteriores para acelerar a construção de interfaces responsivas."
        }
      ]
    },
    {
      category: "Arquitetura, DevOps & Metodologias",
      icon: "bi bi-gear-fill",
      items: [
        { 
          name: "Docker, Docker Compose & AWS", 
          level: "Em evolução", 
          icon: "devicon-docker-plain",
          desc: "Venho usando Docker e Docker Compose para subir múltiplos serviços, redes e bancos locais (além de noções iniciais de EC2/RDS na AWS)." 
        },
        { 
          name: "Microsserviços & RabbitMQ", 
          level: "Em evolução", 
          icon: "bi bi-diagram-3-fill",
          desc: "Primeiros projetos práticos separando serviços com filas duráveis e RPC no RabbitMQ (em Node.js e Java), padrão Observer e isolamento de bancos." 
        },
        { 
          name: "Metodologia Scrum", 
          level: "Scrum Master & Dev", 
          icon: "bi bi-people-fill",
          desc: "Atuei como Scrum Master no JanoSys Akaer e como dev no JanoSys Log, lidando com sprints, backlog, entregas incrementais e alinhamento de time." 
        },
        { 
          name: "Git, Testes & Qualidade de Código", 
          level: "Uso diário", 
          icon: "devicon-git-plain",
          desc: "Versionamento com branches e PRs no GitHub, lint/commitlint nos projetos em equipe e rotinas de testes automatizados e E2E." 
        },
        { 
          name: "Deploy & Hospedagem", 
          level: "Prático", 
          icon: "bi bi-cloud-arrow-up-fill",
          desc: "Publicação de sites estáticos e SPAs no GitHub Pages e na Vercel." 
        }
      ]
    }
  ],
  projects: [
    {
      title: "JanoSys Log — Gestão e Gamificação de Motoristas",
      category: "Full-Stack",
      featured: true,
      summary: "Plataforma criada em parceria com uma transportadora do Vale do Paraíba para organizar a disponibilidade de motoristas agregados, evitar contato duplicado entre operadores e acompanhar rentabilidade e desempenho em tempo real.",
      desc: "Desafio: No dia a dia de uma transportadora, era comum mais de um operador entrar em contato com o mesmo motorista ao mesmo tempo, além de faltar uma visão clara de quem estava disponível e de quais fretes realmente davam retorno. Solução: Criamos uma plataforma web para gerenciar a disponibilidade dos motoristas em tempo real, acompanhar quem está em rota, ranquear a rentabilidade mensal e engajar os motoristas com um painel de gamificação. Participação: Trabalhei tanto no Back-End (Java/Spring Boot) quanto no Front-End (React/TypeScript). No Back-End, criei o bloqueio de contato em memória com TTL, os endpoints e cálculos de rentabilidade (média, ranking e motoristas negativos), a importação de CSVs otimizada com cache e batch insert, o suporte a dois contatos por motorista e ajustes no Docker. No Front-End, construí os painéis de motoristas em rota e indesejados, o card e o modal de ranking com gráficos, a tela de rentabilidade negativa, a edição rápida de contatos, a integração do bloqueio em tempo real e acertos de responsividade.",
      stack: ["React", "TypeScript", "Tailwind CSS", "Zod", "Java 21", "Spring Boot", "RabbitMQ", "MySQL", "Docker", "Swagger"],
      growth: {
        hardSkills: [
          "Consegui resolver um problema real de concorrência criando um lock em memória com TTL no Spring Boot.",
          "Aprendi na prática a otimizar importações pesadas de CSV usando cache em memória e batch insert.",
          "Ganhei bem mais segurança transitando entre Front-End (React/TypeScript), Back-End (Java) e ajustes no Docker."
        ],
        softSkills: [
          "Entendi melhor como traduzir a dor de um cliente real de logística em telas e regras que façam sentido no dia a dia.",
          "Fiquei mais à vontade no trabalho em equipe com Git, lidando com PRs, merges e ajustes de código em conjunto.",
          "Passei a cuidar mais dos detalhes de usabilidade e responsividade sem perder o ritmo das sprints.",
          "Lidar com atrasos e diferenças de comprometimento no time me incomodou bastante e mostrou, na prática, um ponto importante a evoluir: ganhar mais repertório para conversas difíceis e alinhamento de expectativas."
        ]
      },
      links: [
        { label: "Front-End", url: "https://github.com/Janosys-Log/Front-End", icon: "bi bi-github" },
        { label: "Back-End", url: "https://github.com/Janosys-Log/Back-End", icon: "bi bi-github" }
      ]
    },
    {
      title: "CineBridge (Microsserviços com Docker & RabbitMQ)",
      category: "Back-End",
      summary: "Sistema distribuído dividido em 4 microsserviços independentes rodando em 9 containers no Docker Compose, com comunicação assíncrona via RabbitMQ e bancos PostgreSQL isolados por serviço.",
      desc: "Desafio: Quando uma aplicação cresce demais em um único bloco, qualquer mudança afeta o sistema todo e fica difícil escalar partes independentes — como profissionais, projetos, recomendações e notificações. Solução: Estruturei o sistema em 4 microsserviços independentes rodando em 9 containers no Docker Compose, trocando mensagens de forma assíncrona pelo RabbitMQ e com um banco PostgreSQL dedicado para cada serviço. Participação: Fiz o projeto inteiro do zero: os serviços de Profissionais, Projetos, Notificações (com padrão Observer) e a API de Recomendação (usando padrões GoF), a comunicação via eventos e RPC no RabbitMQ, a orquestração com redes, volumes e healthchecks no Docker Compose e os testes ponta a ponta.",
      stack: ["TypeScript", "Node.js", "Docker", "RabbitMQ", "PostgreSQL"],
      growth: {
        hardSkills: [
          "Entendi na prática como separar uma aplicação em microsserviços com bancos independentes (Database-per-Service).",
          "Trabalhei de verdade com mensageria assíncrona e chamadas RPC usando filas duráveis no RabbitMQ.",
          "Evoluí bastante na montagem de ambientes completos com Docker Compose, redes isoladas e healthchecks."
        ],
        softSkills: [
          "Desenvolvi mais paciência e método para investigar bugs que atravessam vários serviços ao mesmo tempo.",
          "Peguei o hábito de validar tudo de ponta a ponta com testes automatizados antes de dar uma entrega como pronta.",
          "Melhorei minha organização para documentar a arquitetura e facilitar que outra pessoa consiga subir o projeto."
        ]
      },
      github: "https://github.com/Spockchaim/TPII_AV4"
    },
    {
      title: "AutoBots: Segurança em API Java com Spring & JWT",
      category: "Back-End",
      summary: "Microsserviço de gestão automotiva em Spring Boot onde implementei autenticação com Spring Security e JWT, matriz de permissões por perfil, HATEOAS, Swagger e 90 cenários de testes E2E.",
      desc: "Desafio: Uma API de gestão automotiva lida com dados sensíveis de empresas, usuários, veículos e serviços, então não basta fazer o CRUD funcionar — cada perfil precisa acessar apenas o que tem permissão. Solução: Construí o microsserviço em Java com Spring Boot adicionando autenticação via Spring Security e JWT, links navegáveis nas respostas (HATEOAS), documentação interativa no Swagger e testes automatizados. Participação: Implementei toda a parte de segurança com Spring Security, tokens JWT e regras de permissão por perfil, corrigi relacionamentos de banco no JPA (ManyToMany/ManyToOne), padronizei os retornos com HATEOAS, configurei o Swagger e montei uma rotina de testes que validou 90 cenários ponta a ponta.",
      stack: ["Java", "Spring Boot", "Spring Security", "Spring Data JPA", "JWT", "HATEOAS", "Swagger", "H2"],
      growth: {
        hardSkills: [
          "Deixei de apenas consumir APIs para realmente protegê-las com Spring Security, filtros e tokens JWT.",
          "Aprofundei meu entendimento sobre relacionamentos no JPA e boas práticas REST com HATEOAS.",
          "Passei a usar Swagger e testes automatizados como parte natural do desenvolvimento, e não só no final."
        ],
        softSkills: [
          "Fiquei muito mais atento a detalhes, já que um erro pequeno em uma regra de permissão abre brecha de segurança.",
          "Aprendi a testar cenários inesperados e validar erro por erro com calma até garantir consistência."
        ]
      },
      github: "https://github.com/Spockchaim/DWIII_AV4"
    },
    {
      title: "Linguagem Natural para SQL com IA",
      category: "IA & Dados",
      summary: "Aplicação em Python que traduz perguntas comuns em português — enviadas por texto numa API FastAPI ou por áudio no Telegram via Whisper — em consultas SQL validadas usando DSPy e Gemma local.",
      desc: "Desafio: Quem não domina SQL normalmente depende de alguém técnico até para fazer consultas simples no banco de dados. Solução: Criamos uma aplicação que entende perguntas comuns em português — enviadas por texto em uma API FastAPI ou por áudio em um bot do Telegram com Whisper — e gera consultas SQL validadas no SQLite usando DSPy e o modelo local Gemma. Participação: Fiquei responsável por organizar e modularizar o código separando o banco de dados do bot, montar e padronizar as tabelas da loja no SQLite, configurar as respostas de áudio com Whisper e estruturar a API REST em FastAPI com Uvicorn.",
      stack: ["Python", "FastAPI", "Uvicorn", "DSPy", "Gemma", "Whisper", "SQLite", "Telegram Bot"],
      growth: {
        hardSkills: [
          "Tive meu primeiro contato prático construindo APIs com FastAPI e Uvicorn em Python.",
          "Aprendi como conectar modelos de IA locais (Gemma, DSPy e Whisper) a uma aplicação real com SQLite.",
          "Pratiquei refatoração e modularização para deixar bot, API e banco separados e mais fáceis de manter."
        ],
        softSkills: [
          "Saí da zona de conforto para testar ferramentas novas de IA que eu nunca tinha usado antes.",
          "Melhorei minha comunicação em equipe para encaixar minhas partes (API, banco e Whisper) no código dos colegas."
        ]
      },
      github: "https://github.com/LuccasLukaDev/IA-Linguagem_Natural_para_SQL-IHC"
    },
    {
      title: "JanoSys Akaer — Controle de Normas Técnicas",
      category: "Full-Stack",
      summary: "Sistema web desenvolvido em parceria com a Akaer para catalogar normas de engenharia aeroespacial, registrar histórico de revisões e controlar acessos por perfil. Atuei como Scrum Master e dev Front-End.",
      desc: "Desafio: Em projetos de engenharia aeroespacial, controlar versões de normas técnicas e saber quem alterou o quê é crítico — fazer isso de forma espalhada gera retrabalho e risco de usar documento desatualizado. Solução: Desenvolvemos uma aplicação web em parceria com a Akaer para catalogar e buscar normas, registrar histórico de revisões e controlar permissões por perfil (RBAC). Participação: Assumi o papel de Scrum Master da equipe e também atuei como desenvolvedor no Front-End em React e TypeScript, organizando sprints, backlog e entregas ao longo do semestre.",
      stack: ["React", "TypeScript", "Vite", "Bootstrap", "Scrum"],
      growth: {
        hardSkills: [
          "Consolidei minha base de React, TypeScript e Vite criando telas e componentes reutilizáveis.",
          "Apliquei controle de acesso por perfis (RBAC) direto nas regras de exibição da interface."
        ],
        softSkills: [
          "Foi minha primeira vez atuando como Scrum Master, conduzindo reuniões, destravando bloqueios e acompanhando o ritmo do time.",
          "Aprendi a negociar prioridades e equilibrar o que o parceiro (Akaer) esperava com o que cabia em cada sprint."
        ]
      },
      github: "https://github.com/janosystime/Janosys-Project-1-Akaer"
    },
    {
      title: "Aerocode Industrial Systems",
      category: "Full-Stack",
      summary: "Sistema Full-Stack em React, Node.js, Prisma e MySQL para acompanhar montagem aeroespacial, com quadro Kanban FIFO com travas lógicas e tela de gráficos para medir desempenho sob concorrência.",
      desc: "Desafio: Controlar a montagem de aeronaves, peças e etapas produtivas exige regras rígidas de ordem (FIFO), dados persistidos de forma confiável e visibilidade sobre como o sistema se comporta sob carga. Solução: Evoluí o sistema para uma aplicação Full-Stack com um quadro Kanban que aplica travas lógicas nas etapas, persistência em MySQL via Prisma ORM e uma tela com gráficos para medir desempenho sob concorrência. Participação: Desenvolvi o projeto completo sozinho — desde a interface em React e TypeScript até a API em Node.js com Express, modelagem no Prisma ORM e banco MySQL.",
      stack: ["React 19", "TypeScript", "Node.js", "Express", "Prisma ORM", "MySQL"],
      growth: {
        hardSkills: [
          "Foi o projeto em que fechei o ciclo Full-Stack completo por conta própria com React, Node.js, Express, Prisma e MySQL.",
          "Pratiquei traduzir regras de negócio bem específicas (como travas FIFO) em lógica limpa de código e métricas com gráficos."
        ],
        softSkills: [
          "Enxerguei na prática o valor de evoluir um sistema aos poucos — ele nasceu como CLI e virou uma aplicação web completa.",
          "Ganhei autonomia para me virar em travamentos de ponta a ponta, do banco até o navegador."
        ]
      },
      github: "https://github.com/Spockchaim/AV3",
      demo: "https://av-2-chaim.vercel.app"
    },
    {
      title: "JanoSys IBGE — Dados Demográficos de SJC",
      category: "IA & Dados",
      summary: "Meu primeiro projeto em equipe na faculdade: plataforma em Python e Flask que coleta e trata dados públicos do IBGE sobre São José dos Campos e exibe tudo em gráficos interativos com Plotly.",
      desc: "Desafio: Os dados públicos do IBGE sobre São José dos Campos são riquíssimos, mas difíceis de interpretar diretamente em planilhas brutas. Solução: Criamos uma plataforma web que coleta, trata e transforma esses dados demográficos e econômicos em gráficos interativos fáceis de explorar. Participação: Concentrei minha atuação no Back-End com Python e Flask, fazendo a raspagem e limpeza das bases com Pandas e gerando os gráficos interativos com Plotly.",
      stack: ["Python", "Flask", "Pandas", "Plotly", "Bootstrap"],
      growth: {
        hardSkills: [
          "Dei meus primeiros passos reais com análise de dados usando Python, Pandas e gráficos interativos com Plotly.",
          "Construí minhas primeiras rotas web e integrações de Back-End usando Flask."
        ],
        softSkills: [
          "Foi minha primeira experiência programando em equipe de verdade, aprendendo a dividir tarefas e versionar código com Git.",
          "Trouxe a visão analítica da minha experiência anterior em negócios para escolher quais dados realmente valia mostrar."
        ]
      },
      github: "https://github.com/janosystime/Janosys-Project",
      demo: "https://janosys-project-api1.vercel.app/"
    }
  ],
  certificates: [
    {
      title: "Java Fundamentals",
      date: "Jun 2023",
      inst: "Oracle / SENAC",
      desc: "Primeiro contato estruturado com Java, passando por sintaxe, lógica de programação, arrays e tipos primitivos."
    },
    {
      title: "Java Foundations",
      date: "Dez 2023",
      inst: "Oracle / SENAC",
      desc: "Continuação da trilha Java com foco em orientação a objetos (POO), herança, polimorfismo e tratamento de exceções."
    },
    {
      title: "Desenvolvimento para Android",
      date: "Jun 2024",
      inst: "SENAI",
      desc: "Criação de apps nativos com Kotlin, Android SDK, montagem de telas e consumo de APIs."
    },
    {
      title: "Front-End Senac",
      date: "Fev 2024",
      inst: "SENAC",
      desc: "Base de HTML5, CSS3, responsividade e controle de versão com Git e GitHub."
    },
    {
      title: "Scrum - FGV",
      date: "Ago 2025",
      inst: "Fundação Getulio Vargas",
      desc: "Fundamentos de metodologias ágeis e organização de projetos usando o framework Scrum.",
      link: "docs/certificados/scrum-fgv.pdf"
    },
    {
      title: "Escola de Inovadores - CPS",
      date: "Out 2025",
      inst: "Centro Paula Souza",
      desc: "Programa do Centro Paula Souza focado em empreendedorismo, validação de ideias e modelagem de negócios.",
      link: "docs/certificados/escola-de-inovadores-cps.pdf"
    }
  ],
  events: [
    {
      title: "Python Brasil 2025",
      desc: "Participei da edição de 2025 do maior encontro da comunidade Python na América Latina. Foi muito legal acompanhar palestras sobre IA, dados e back-end, além de trocar ideia com gente da área de todo o país.",
      date: "2025",
      image: "docs/imagens/eventos/python-brasil-2025.jpg"
    },
    {
      title: "Maratona FATEC",
      desc: "Experiência resolvendo problemas de lógica, algoritmos e estruturas de dados em equipe sob pressão de tempo — bom treino para pensar rápido e organizar soluções.",
      date: "2025",
      image: "docs/imagens/eventos/maratona-fatec-sjc.jpeg"
    },
    {
      title: "PyDay #1",
      desc: "Primeiro encontro local da comunidade PythonSJC que participei, com palestras e conversas práticas sobre Python, ciência e engenharia de dados na região.",
      date: "2025",
      image: "docs/imagens/eventos/pyday-sjc-01.jpeg"
    },
    {
      title: "PyDay #2",
      desc: "Voltei na segunda edição do PyDay SJC, acompanhando atividades práticas de web scraping, automação e criação de APIs em Python.",
      date: "2025",
      image: "docs/imagens/eventos/pyday-sjc-02.jpeg"
    }
  ]
};

// DOM Renderer Functions
function renderSkills() {
  const container = document.getElementById("skills-container");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.skills.map((cat, idx) => `
    <div class="skills-card">
      <div class="skills-card-header">
        <div class="skills-icon-box">
          <i class="${cat.icon}"></i>
        </div>
        <h3 class="skills-card-title">${cat.category}</h3>
      </div>
      <div class="skills-list">
        ${cat.items.map(s => `
          <div class="soft-skill-item">
            <div class="soft-skill-label">
              <span class="skill-name">
                ${s.icon ? `<i class="${s.icon} tech-icon"></i> ` : ''}${s.name}
              </span>
              ${s.level ? `<span class="skill-level-badge">${s.level}</span>` : ''}
            </div>
            <p class="soft-skill-desc">${s.desc}</p>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

function renderProjects(activeFilter = "all") {
  const container = document.getElementById("projects-container");
  if (!container) return;

  const items = PORTFOLIO_DATA.projects
    .map((p, idx) => ({ ...p, _index: idx }))
    .filter(p => activeFilter === "all" || p.category === activeFilter);

  container.innerHTML = items.map(p => {
    const isFeatured = p.featured && activeFilter === "all";
    return `
      <article class="project-card${isFeatured ? ' project-featured' : ''}" data-project-index="${p._index}" tabindex="0" role="button" aria-label="Ver detalhes de ${p.title}">
        <div class="project-content">
          <div class="project-top-meta">
            ${isFeatured ? '<span class="featured-badge"><i class="bi bi-star-fill"></i> Projeto Principal</span>' : ''}
            ${p.category ? `<span class="project-category-badge">${p.category}</span>` : ''}
          </div>
          <h3 class="project-card-title">${p.title}</h3>
          <p class="project-desc">${p.summary || p.desc}</p>
          <span class="project-more-hint">Ver detalhes e evolução no projeto <i class="bi bi-arrow-up-right"></i></span>
          <div class="project-stack">
            ${p.stack.map(renderTechTag).join('')}
          </div>
          <div class="project-links">
            ${p.links ? p.links.map(l => `
              <a href="${l.url}" target="_blank" class="btn btn-secondary btn-sm">
                <i class="${l.icon || 'bi bi-github'}"></i> ${l.label}
              </a>
            `).join('') : ''}
            ${p.github ? `
              <a href="${p.github}" target="_blank" class="btn btn-secondary btn-sm">
                <i class="bi bi-github"></i> Repositório
              </a>
            ` : ''}
            ${p.demo ? `
              <a href="${p.demo}" target="_blank" class="btn btn-primary btn-sm">
                <i class="bi bi-box-arrow-up-right"></i> Ver Demo
              </a>
            ` : ''}
          </div>
        </div>
      </article>
    `;
  }).join('');

  container.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      openProjectModal(Number(card.dataset.projectIndex));
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        if (e.target.closest("a")) return;
        e.preventDefault();
        openProjectModal(Number(card.dataset.projectIndex));
      }
    });
  });
}

function setupProjectFilters() {
  const filterBar = document.getElementById("projects-filter");
  if (!filterBar) return;

  filterBar.querySelectorAll(".filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      filterBar.querySelectorAll(".filter-pill").forEach(b => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter);
    });
  });
}

function formatProjectDescription(desc) {
  const sections = desc.split(/(?=(?:Desafio|Problema|Solução|Participação):)/g).map(s => s.trim()).filter(Boolean);
  if (sections.length > 1) {
    return sections.map(sec => {
      const match = sec.match(/^(Desafio|Problema|Solução|Participação):\s*(.*)$/s);
      if (match) {
        return `
          <div class="modal-desc-block">
            <span class="modal-desc-label">${match[1]}</span>
            <p>${match[2]}</p>
          </div>
        `;
      }
      return `<p>${sec}</p>`;
    }).join('');
  }
  return `<p>${desc}</p>`;
}

function openProjectModal(index) {
  const project = PORTFOLIO_DATA.projects[index];
  const modal = document.getElementById("project-modal");
  if (!project || !modal) return;

  document.getElementById("modal-project-title").textContent = project.title;

  const growthHtml = project.growth ? `
    <div class="modal-growth-section">
      <span class="modal-desc-label">Evolução no Projeto</span>
      <div class="modal-growth-grid">
        <div class="modal-growth-card">
          <h4 class="modal-growth-heading"><i class="bi bi-cpu-fill"></i> Hard Skills</h4>
          <ul class="modal-growth-list">
            ${project.growth.hardSkills.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        <div class="modal-growth-card">
          <h4 class="modal-growth-heading"><i class="bi bi-people-fill"></i> Soft Skills</h4>
          <ul class="modal-growth-list">
            ${project.growth.softSkills.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>
  ` : '';

  document.getElementById("modal-project-body").innerHTML = formatProjectDescription(project.desc) + growthHtml;
  document.getElementById("modal-project-stack").innerHTML = project.stack
    .map(renderTechTag)
    .join('');

  const linksHtml = [
    ...(project.links ? project.links.map(l => `
      <a href="${l.url}" target="_blank" class="btn btn-secondary btn-sm">
        <i class="${l.icon || 'bi bi-github'}"></i> ${l.label}
      </a>
    `) : []),
    ...(project.github ? [`
      <a href="${project.github}" target="_blank" class="btn btn-secondary btn-sm">
        <i class="bi bi-github"></i> Repositório
      </a>
    `] : []),
    ...(project.demo ? [`
      <a href="${project.demo}" target="_blank" class="btn btn-primary btn-sm">
        <i class="bi bi-box-arrow-up-right"></i> Ver Demo
      </a>
    `] : [])
  ].join('');

  document.getElementById("modal-project-links").innerHTML = linksHtml;

  modal.hidden = false;
  requestAnimationFrame(() => modal.classList.add("is-open"));
  document.body.classList.add("modal-open");
}

function closeProjectModal() {
  const modal = document.getElementById("project-modal");
  if (!modal || modal.hidden) return;

  modal.classList.remove("is-open");
  document.body.classList.remove("modal-open");
  setTimeout(() => {
    if (!modal.classList.contains("is-open")) {
      modal.hidden = true;
    }
  }, 250);
}

function setupProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close");
  if (!modal) return;

  if (closeBtn) {
    closeBtn.addEventListener("click", closeProjectModal);
  }
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });
}

function renderCertificates() {
  const container = document.getElementById("certificates-container");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.certificates.map(c => `
    <div class="certificate-card">
      <div class="certificate-header">
        <span class="certificate-date"><i class="bi bi-calendar3"></i> ${c.date}</span>
        <span class="certificate-badge">${c.inst}</span>
      </div>
      <h3 class="certificate-title">${c.title}</h3>
      <p class="certificate-desc">${c.desc}</p>
      ${c.link ? `
        <a href="${c.link}" target="_blank" class="certificate-link">
          Ver Credencial <i class="bi bi-box-arrow-up-right"></i>
        </a>
      ` : ''}
    </div>
  `).join('');
}

// Render Events
function renderEvents() {
  const container = document.getElementById("events-container");
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.events.map((e, idx) => `
    <article class="event-card" data-event-index="${idx}" tabindex="0" role="button" aria-label="Ampliar foto de ${e.title}">
      <div class="event-img-wrapper">
        <img src="${e.image}" alt="${e.title}" class="event-img" loading="lazy">
        <span class="event-date-badge">${e.date}</span>
        <span class="event-zoom-hint" aria-hidden="true"><i class="bi bi-arrows-fullscreen"></i></span>
      </div>
      <div class="event-body">
        <h3 class="event-title">${e.title}</h3>
        <p class="event-desc">${e.desc}</p>
      </div>
    </article>
  `).join('');

  container.querySelectorAll(".event-card").forEach(card => {
    card.addEventListener("click", () => {
      openEventLightbox(Number(card.dataset.eventIndex));
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEventLightbox(Number(card.dataset.eventIndex));
      }
    });
  });
}

let currentEventIndex = 0;

function updateEventLightboxContent(index) {
  const events = PORTFOLIO_DATA.events;
  if (!events.length) return;
  currentEventIndex = (index + events.length) % events.length;
  const ev = events[currentEventIndex];

  const img = document.getElementById("lightbox-img");
  img.src = ev.image;
  img.alt = ev.title;
  document.getElementById("lightbox-title").textContent = ev.title;
  document.getElementById("lightbox-date").textContent = ev.date;
  document.getElementById("lightbox-desc").textContent = ev.desc;
}

function openEventLightbox(index) {
  const lightbox = document.getElementById("event-lightbox");
  if (!lightbox) return;

  updateEventLightboxContent(index);
  lightbox.hidden = false;
  requestAnimationFrame(() => lightbox.classList.add("is-open"));
  document.body.classList.add("modal-open");
}

function closeEventLightbox() {
  const lightbox = document.getElementById("event-lightbox");
  if (!lightbox || lightbox.hidden) return;

  lightbox.classList.remove("is-open");
  document.body.classList.remove("modal-open");
  setTimeout(() => {
    if (!lightbox.classList.contains("is-open")) {
      lightbox.hidden = true;
    }
  }, 220);
}

function setupEventLightbox() {
  const lightbox = document.getElementById("event-lightbox");
  if (!lightbox) return;

  document.getElementById("lightbox-close")?.addEventListener("click", closeEventLightbox);
  document.getElementById("lightbox-prev")?.addEventListener("click", (e) => {
    e.stopPropagation();
    updateEventLightboxContent(currentEventIndex - 1);
  });
  document.getElementById("lightbox-next")?.addEventListener("click", (e) => {
    e.stopPropagation();
    updateEventLightboxContent(currentEventIndex + 1);
  });

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeEventLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeEventLightbox();
    if (e.key === "ArrowLeft") updateEventLightboxContent(currentEventIndex - 1);
    if (e.key === "ArrowRight") updateEventLightboxContent(currentEventIndex + 1);
  });
}

// Setup Current Year in Footer
function setupFooterYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

// Shrink Header on Scroll
function handleHeaderScroll() {
  const header = document.getElementById("main-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("header-scrolled");
    } else {
      header.classList.remove("header-scrolled");
    }
  });
}

// Active Nav Item Link Highlighting on Scroll using IntersectionObserver
function setupNavigationHighlight() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observerOptions = {
    root: null,
    rootMargin: "-20% 0px -60% 0px", // triggers when section is in the middle viewport
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach(link => {
          if (link.getAttribute("data-section") === id) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

// Mobile Menu Navigation Toggle
function setupMobileMenu() {
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!menuToggle || !navMenu) return;

  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("menu-open");
    const isOpen = navMenu.classList.contains("menu-open");
    menuToggle.innerHTML = isOpen ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
  });

  // Close menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("menu-open");
      menuToggle.innerHTML = '<i class="bi bi-list"></i>';
    });
  });
}

function setupTechTooltips() {
  let tooltip = document.getElementById("tech-tooltip");
  if (!tooltip) {
    tooltip = document.createElement("div");
    tooltip.id = "tech-tooltip";
    tooltip.className = "tech-tooltip";
    tooltip.setAttribute("role", "tooltip");
    document.body.appendChild(tooltip);
  }

  let activeTarget = null;

  const positionTooltip = (target) => {
    const rect = target.getBoundingClientRect();
    const tipRect = tooltip.getBoundingClientRect();
    const gap = 10;

    let top = rect.top - tipRect.height - gap;
    if (top < 12) {
      top = rect.bottom + gap;
    }

    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    const maxLeft = window.innerWidth - tipRect.width - 12;
    left = Math.max(12, Math.min(left, maxLeft));

    tooltip.style.top = `${top}px`;
    tooltip.style.left = `${left}px`;
  };

  const show = (target) => {
    const text = target.getAttribute("data-tooltip");
    if (!text) return;
    activeTarget = target;
    tooltip.textContent = text;
    tooltip.classList.add("is-visible");
    positionTooltip(target);
  };

  const hide = () => {
    activeTarget = null;
    tooltip.classList.remove("is-visible");
  };

  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest("[data-tooltip]");
    if (target) show(target);
  });

  document.addEventListener("mouseout", (e) => {
    const target = e.target.closest("[data-tooltip]");
    if (target && target === activeTarget && !target.contains(e.relatedTarget)) {
      hide();
    }
  });

  window.addEventListener("scroll", hide, true);
}

function setupScrollReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = document.querySelectorAll(
    ".section-header, .details-card, .skills-card, .project-card, .certificate-card, .event-card, .contact-card, .contact-form"
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });

  targets.forEach(el => {
    el.classList.add("reveal-on-scroll");
    observer.observe(el);
  });
}

function setupThemeToggle() {
  const btn = document.getElementById("theme-toggle");
  const icon = document.getElementById("theme-icon");
  const root = document.documentElement;

  const applyTheme = (theme) => {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      if (icon) icon.className = "bi bi-sun-fill";
    } else {
      root.removeAttribute("data-theme");
      if (icon) icon.className = "bi bi-moon-fill";
    }
  };

  const saved = localStorage.getItem("portfolio-theme");
  applyTheme(saved || "light");

  if (!btn) return;
  btn.addEventListener("click", () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    localStorage.setItem("portfolio-theme", next);
    applyTheme(next);
  });
}

// Initialize Page
function init() {
  setupThemeToggle();
  setupFooterYear();
  renderSkills();
  renderProjects();
  renderCertificates();
  renderEvents();
  
  // Setup interactions and scroll animations
  handleHeaderScroll();
  setupNavigationHighlight();
  setupMobileMenu();
  setupProjectFilters();
  setupProjectModal();
  setupEventLightbox();
  setupTechTooltips();
  setupScrollReveal();
}

document.addEventListener("DOMContentLoaded", init);
