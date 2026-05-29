import { Degree, Experience, Certification, Skill } from './types';

export const personalInfo = {
  name: "Nícolas Sinclair Oliveira Barbosa",
  age: 28,
  location: "Salvador, Bahia, Brasil",
  email: "nicolassinclair777@gmail.com",
  secondaryEmail: "nicolassinclair666@gmail.com",
  phone: "(71) 98173-1545",
  title: "Modern Finance & AI-Driven Administration",
  bio: "Profissional especializado em Administração, Operações Administrativo-Financeiras e Gestão de Processos. Destaco-me por integrar metodologias administrativas tradicionais com tecnologia avançada, incluindo análise avançada de dados no Excel/Power BI e engenharia de prompts com IA Generativa para aceleração de produtividade empresarial. Sólida experiência em faturamento de contas médicas, contas a pagar multi-empresa, conciliação bancária, análise de contratos e auditoria de processos em grandes marcas e plataformas de apostas.",
  salaryPretension: "R$ 2.000,00",
  socials: {
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    whatsapp: "https://wa.me/5571981731545"
  }
};

export const degrees: Degree[] = [
  {
    name: "Tecnólogo em Gestão Financeira",
    type: "Tecnólogo",
    institution: "UNIFATECIE - Centro Universitário",
    expectedCompletion: "2027",
    curriculum: "2023/1",
    status: "Ativo",
    completedWorkload: 140,
    completedPercentage: 15,
    courses: [
      { code: "3411", name: "Introdução ao Curso de Gestão Financeira", grade: "8.0", workload: 70, freq: "100%", status: "Aprovado", series: 1 },
      { code: "928", name: "Fundamentos da Administração", grade: "8.7", workload: 70, freq: "100%", status: "Aprovado", series: 1 },
      { code: "2585", name: "Análise de Investimentos", workload: 70, status: "Em Curso", series: 2 },
      { code: "27", name: "Economia", workload: 70, status: "Em Curso", series: 2 },
      { code: "3323", name: "ACE - Sustentabilidade", workload: 100, status: "Em Curso", series: 2 },
      { code: "521", name: "Contabilidade Geral", workload: 70, status: "Em Curso", series: 2 },
      { code: "2308", name: "Negócios Eletrônicos", workload: 70, status: "A Cursar", series: 3 },
      { code: "298", name: "Psicologia Organizacional", workload: 70, status: "A Cursar", series: 3 },
      { code: "66", name: "Marketing Digital", workload: 70, status: "A Cursar", series: 3 },
      { code: "1191", name: "Fundamentos do Marketing", workload: 70, status: "A Cursar", series: 4 },
      { code: "148", name: "Empreendedorismo", workload: 70, status: "A Cursar", series: 4 },
      { code: "2511", name: "Direito Empresarial", workload: 70, status: "A Cursar", series: 4 },
      { code: "428", name: "Projeto Integrador I", workload: 100, status: "A Cursar", series: 4 },
      { code: "2426", name: "Gestão Orçamentária", workload: 70, status: "A Cursar", series: 5 },
      { code: "2586", name: "Análise das Demonstrações Contábeis", workload: 70, status: "A Cursar", series: 5 },
      { code: "31", name: "Matemática Financeira", workload: 70, status: "A Cursar", series: 5 },
      { code: "177", name: "Gestão de Projetos", workload: 70, status: "A Cursar", series: 6 },
      { code: "1886", name: "Projeto Integrador II", workload: 100, status: "A Cursar", series: 6 },
      { code: "227", name: "Gestão de Custos", workload: 70, status: "A Cursar", series: 6 },
      { code: "2561", name: "Finanças Corporativas", workload: 70, status: "A Cursar", series: 6 },
      { code: "A164", name: "Avaliação Integrada I - Gestão Financeira", workload: 70, status: "A Cursar", series: 6 },
      { code: "F00482", name: "ACE - Inclusão", workload: 100, status: "A Cursar", series: 6 }
    ]
  },
  {
    name: "Bacharelado em Administração",
    type: "Bacharelado",
    institution: "UNIFATECIE - Centro Universitário",
    expectedCompletion: "2028",
    curriculum: "2023/1",
    status: "Ativo",
    completedWorkload: 140,
    completedPercentage: 8,
    courses: [
      { code: "3389", name: "Introdução ao Curso de Administração", grade: "9.0", workload: 70, freq: "100%", status: "Aprovado", series: 1 },
      { code: "928", name: "Fundamentos da Administração", grade: "8.7", workload: 70, freq: "100%", status: "Aprovado", series: 1 },
      { code: "117", name: "Comunicação e Expressão", workload: 70, status: "Em Curso", series: 2 },
      { code: "177", name: "Gestão de Projetos", workload: 70, status: "Em Curso", series: 2 },
      { code: "27", name: "Economia", workload: 70, status: "Em Curso", series: 2 },
      { code: "3323", name: "ACE - Sustentabilidade", workload: 100, status: "Em Curso", series: 2 },
      { code: "2308", name: "Negócios Eletrônicos", workload: 70, status: "A Cursar", series: 3 },
      { code: "66", name: "Marketing Digital", workload: 70, status: "A Cursar", series: 3 },
      { code: "148", name: "Empreendedorismo", workload: 70, status: "A Cursar", series: 4 },
      { code: "1566", name: "Sociologia Geral", workload: 70, status: "A Cursar", series: 4 },
      { code: "428", name: "Projeto Integrador I", workload: 50, status: "A Cursar", series: 4 },
      { code: "521", name: "Contabilidade Geral", workload: 70, status: "A Cursar", series: 4 },
      { code: "173", name: "Planejamento Estratégico", workload: 70, status: "A Cursar", series: 5 },
      { code: "2422", name: "Gestão de Pessoas", workload: 70, status: "A Cursar", series: 5 },
      { code: "2426", name: "Gestão Orçamentária", workload: 70, status: "A Cursar", series: 5 },
      { code: "1742", name: "Administração de Materiais e Patrimônio", workload: 70, status: "A Cursar", series: 6 },
      { code: "227", name: "Gestão de Custos", workload: 70, status: "A Cursar", series: 6 },
      { code: "2511", name: "Direito Empresarial", workload: 70, status: "A Cursar", series: 6 },
      { code: "A11", name: "Avaliação Integrada I - Administração", workload: 35, status: "A Cursar", series: 6 },
      { code: "F00482", name: "ACE - Inclusão", workload: 100, status: "A Cursar", series: 6 }
    ]
  }
];

export const experiences: Experience[] = [
  {
    role: "Assistente Administrativo Financeiro (Administração Condominial)",
    company: "MS Condomínios",
    period: "06/2025 - 10/2025",
    description: "Atuação direta na área financeira estruturada, gerenciando rotinas financeiras e de documentação para múltiplos condomínios simultaneamente, garantindo conciliação, prestação de contas, controle rígido de prazos e fluxo operacional eficiente.",
    activities: [
      "Controle e lançamento de contas a pagar, gestão de fluxo financeiro diário e acompanhamento rigoroso de vencimentos administrativos.",
      "Conciliação bancária de dezenas de condomínios em diferentes portais e instituições bancárias, assegurando exatidão absoluta nos lançamentos.",
      "Gestão financeira de múltiplos condomínios (múltiplos CNPJs correspondentes) sob alto volume de demandas concorrentes.",
      "Organização documental administrativa e digitalização segura de comprovantes, relatórios fiscais e relatórios gerenciais das operações.",
      "Suporte geral à elaboração de relatórios mensais para auditoria interna e conselhos fiscais condominiais.",
      "Apoio estrutural no desenvolvimento de orçamentos, aplicação de multas regimentais, redação de atas e suporte em assembleias convocárias.",
      "Canal direto de atendimento a síndicos, moradores e fornecedores comerciais, mitigando conflitos e resolvendo chamados num SLA reduzido."
    ],
    skillsAssociated: ["Contas a Pagar", "Gestão Condominial", "Conciliação Bancária", "Múltiplos CNPJs", "Relatórios Gerenciais"]
  },
  {
    role: "Analista Administrativo Financeiro (Consórcios)",
    company: "BM Corporation",
    period: "07/2023 - 02/2025",
    description: "Responsabilidade operacional de ponta a ponta na gestão administrativa e operacional de carteiras e processos de consórcios, desde a análise documental minuciosa da contratação até o monitoramento crítico pós-venda.",
    activities: [
      "Elaboração, conferência detalhada e gestão ativa de contratos entre clientes e administradoras nacionais de consórcios.",
      "Controle de faturamento, liquidação de cotas, repasses de lances e acompanhamento financeiro de fluxo de caixa operacional.",
      "Gestão integral do fluxo de contemplações, orientando o cliente na assembleia, exigências, reuniões e conferência de cartas de crédito.",
      "Análise de contratos estruturados, verificação cadastral complexa de adquirentes e checagem de garantias jurídicas reais.",
      "Elaboração de relatórios gerenciais avançados indicando KPIs de conversão de consórcios e projeções de comissionamentos.",
      "Relacionamento institucional direto e diário com bancos parceiros, instituições de crédito e grandes administradoras.",
      "Atendimento consultivo ao cliente de alto padrão, desenraizando dúvidas tributárias e de documentação em todas as fases do consórcio."
    ],
    skillsAssociated: ["Consórcios", "Análise de Crédito", "Auditoria Contratual", "Gestão de Caixa", "Atendimento Corporativo"]
  },
  {
    role: "Assistente Administrativo (Área de Serviços / Varejo)",
    company: "Grupo Ramiro Campelo (Lojas Guaibim, Casas + Fácil e Motorola)",
    period: "08/2022 - 07/2023",
    description: "Desempenhou suporte tático e administrativo-analítico focado na otimização da área comercial de serviços (garantias estendidas, seguros, financiamentos em balcão) de redes varejistas do grupo.",
    activities: [
      "Compilação, tratamento de dados e elaboração de relatórios gerenciais diários com indicadores de desempenho das lojas físicas (KPIs).",
      "Monitoramento estratégico de metas individuais de vendas de serviços e campanhas promocionais por filial operante.",
      "Suporte estratégico e operacional de dados a gerentes regionais de filiais para viabilizar tomadas de decisão rápidas de estoque ou metas.",
      "Consolidação integrada de faturamentos comerciais de múltiplas marcas irmãs (Lojas Guaibim, Casas + Fácil e Motorola).",
      "Comunicação fluida inter-departamentos sobre campanhas, incentivos comerciais e novos produtos de crédito ou seguros.",
      "Otimização e mapeamento de rotinas operacionais no núcleo de varejo, reduzindo erros de arquivamento de vendas de seguros em 15%."
    ],
    skillsAssociated: ["KPIs Comerciais", "Análise de Vendas", "Suporte Gerencial", "Faturamento Integrado", "Mapeamento de Rotinas"]
  },
  {
    role: "Analista de Defesas e Odds / Suporte Técnico (Apostas Esportivas)",
    company: "Arena Esportiva",
    period: "02/2021 - 11/2022",
    description: "Atuação estratégica e operacional na vanguarda analítica e tecnológica de uma grande plataforma nacional de apostas, migrando do suporte técnico à inteligência matemática de cálculo de probabilidades e odds.",
    activities: [
      "Suporte técnico especializado remoto nível 2 para centenas de pontos de venda, incluindo configuração de terminais e impressoras térmicas.",
      "Atendimento direto e em tempo real a gerentes regionais sobre transações digitais, bilhetes estornados ou problemas com servidores.",
      "Validação operacional de bilhetes emitidos, cruzando dados de apostas para garantir auditoria contra fraudes e conformidade interna de riscos.",
      "Monitoramento dinâmico de conexões de pontos de venda e integridade de feeds de dados em tempo real da plataforma esportiva.",
      "Análise matemática, calibração e ajuste estatístico de odds de competições nacionais e globais visando aumentar o lucro bruto operacional.",
      "Análise comparativa em tempo real de odds com concorrentes mundiais para detecção de anomalias estatísticas ou arbitragem ilegal.",
      "Reporte diário de falhas sistêmicas e proposição de atualizações no painel operacional de traders."
    ],
    skillsAssociated: ["Análise de Odds", "Gestão de Risco", "Suporte Remoto", "Tecnologia de Sistemas", "Monitoramento de Logística"]
  },
  {
    role: "Jovem Aprendiz Administrativo (Faturamento Hospitalar)",
    company: "Santa Casa de Misericórdia da Bahia",
    period: "01/2018 - 05/2019",
    description: "Início formador no setor de administração hospitalar estruturado da prestigiada instituição filantrópica, atuando com rotinas no núcleo chave de faturamento de contas de pacientes e operadoras de planos de saúde.",
    activities: [
      "Coleta, verificação prévia e organização de prontuários médicos e guias de internação física de pacientes conveniados.",
      "Triagem especializada no faturamento de contas médicas, conferindo diárias operacionais, taxas de material cirúrgico e exames.",
      "Lançamento de cirurgias e materiais no sistema corporativo hospitalar de acordo com convênios nacionais estruturados.",
      "Conferência minuciosa de glosas médicas visando reenviar recursos com provas fiscais e documentais consolidadas.",
      "Apoio logístico no transporte de prontuários auditados para os representantes das operadoras de saúde parceiras."
    ],
    skillsAssociated: ["Faturamento Médico", "Administração Hospitalar", "Excel Avançado", "Sistemas ERP", "Controle de Glosas"]
  }
];

export const certifications: Certification[] = [
  // AI certificates (all from DIO, 2026)
  { name: "NotebookLM: Treinando uma IA de Aprendizagem", institution: "Digital Innovation One (DIO)", year: "2026", workload: "4h", category: "IA & Inovação" },
  { name: "Copiloto de Vendas com IA para Atendimento ao Cliente", institution: "Digital Innovation One (DIO)", year: "2026", workload: "4h", category: "IA & Inovação" },
  { name: "Fundamentos da IA Moderna: Machine Learning, LLMs e Agentes", institution: "Digital Innovation One (DIO)", year: "2026", workload: "2h", category: "IA & Inovação" },
  { name: "Técnicas e Práticas Avançadas de Engenharia de Prompt", institution: "Digital Innovation One (DIO)", year: "2026", workload: "2h", category: "IA & Inovação" },
  { name: "Aplicações Práticas da Inteligência Artificial", institution: "Digital Innovation One (DIO)", year: "2026", workload: "2h", category: "IA & Inovação" },
  { name: "Tudo o que Você Precisa Saber para Começar a Usar IA", institution: "Digital Innovation One (DIO)", year: "2026", workload: "2h", category: "IA & Inovação" },
  { name: "Argumentação Comercial Avançada com IA", institution: "Digital Innovation One (DIO)", year: "2026", workload: "1h", category: "IA & Inovação" },
  { name: "Acelerando Sua Produtividade Pessoal com IA", institution: "Digital Innovation One (DIO)", year: "2026", workload: "1h", category: "IA & Inovação" },
  { name: "IA Aplicada a Vendas - HEINEKEN Bootcamp", institution: "Digital Innovation One (DIO)", year: "2026", workload: "1h", category: "IA & Inovação" },
  { name: "Introdução à Engenharia de Prompts", institution: "Digital Innovation One (DIO)", year: "2026", workload: "1h", category: "IA & Inovação" },
  { name: "Simplificando Tarefas e Ganhando Foco com IA", institution: "Digital Innovation One (DIO)", year: "2026", workload: "1h", category: "IA & Inovação" },
  { name: "Transformando Sua Rotina com IA: Assistente de Metas", institution: "Digital Innovation One (DIO)", year: "2026", workload: "1h", category: "IA & Inovação" },
  
  // Finance & Accounting (Bradesco & others)
  { name: "Finanças, Matemática Financeira & HP 12C", institution: "Fundação Bradesco - Escola Virtual", year: "2026", workload: "20h", category: "Finanças & Contabilidade" },
  { name: "Contabilidade Empresarial", institution: "Fundação Bradesco - Escola Virtual", year: "2026", workload: "10h", category: "Finanças & Contabilidade" },
  { name: "Análise de Balanços e Demonstrativos Financeiros", institution: "Fundação Bradesco - Escola Virtual", year: "2026", workload: "10h", category: "Finanças & Contabilidade" },
  { name: "Microsoft Excel 2016 - Avançado com Dashboards", institution: "Fundação Bradesco - Escola Virtual", year: "2026", workload: "30h", category: "Finanças & Contabilidade" },
  { name: "Análise de Dados no Power BI", institution: "Fundação Bradesco - Escola Virtual", year: "2026", workload: "4h", category: "Finanças & Contabilidade" },
  { name: "Preparação de Dados para Análise - Power BI", institution: "Fundação Bradesco - Escola Virtual", year: "2026", workload: "7h", category: "Finanças & Contabilidade" },
  { name: "Introdução à Análise de Dados - Power BI", institution: "Fundação Bradesco - Escola Virtual", year: "2026", workload: "5h", category: "Finanças & Contabilidade" },

  // Admin & general (Bradesco)
  { name: "Introdução à Administração de Empresas", institution: "Fundação Bradesco - Escola Virtual", year: "2019", workload: "12h", category: "Administração & Produtividade" },
  { name: "Comunicação Empresarial Estratégica", institution: "Fundação Bradesco - Escola Virtual", year: "2019", workload: "12h", category: "Administração & Produtividade" },
  { name: "Atendimento ao Público e SAC", institution: "Fundação Bradesco - Escola Virtual", year: "2019", workload: "10h", category: "Administração & Produtividade" },
  { name: "Postura e Imagem Profissional de Sucesso", institution: "Fundação Bradesco - Escola Virtual", year: "2019", workload: "10h", category: "Administração & Produtividade" },
  { name: "Fundamentos de TI - Hardware e Software", institution: "Fundação Bradesco - Escola Virtual", year: "2019", workload: "15h", category: "Administração & Produtividade" },
  { name: "Desenvolvimento Profissional no Trabalho", institution: "Fundação Bradesco - Escola Virtual", year: "2019", workload: "10h", category: "Administração & Produtividade" },
  { name: "Microsoft Word 2013 - Intermediário", institution: "Fundação Bradesco - Escola Virtual", year: "2019", workload: "13h", category: "Administração & Produtividade" }
];

export const skills: Skill[] = [
  // Finance
  { name: "Contas a Pagar & Receber", level: "Avançado", category: "Finanças" },
  { name: "Conciliação Bancária", level: "Avançado", category: "Finanças" },
  { name: "Matemática Financeira (HP 12C)", level: "Avançado", category: "Finanças" },
  { name: "Análise de Balanços & DRE", level: "Intermediário", category: "Finanças" },
  { name: "Gestão Orçamentária", level: "Intermediário", category: "Finanças" },
  { name: "Faturamento Hospitalar", level: "Intermediário", category: "Finanças" },

  // Admin
  { name: "Rotinas Administrativas", level: "Avançado", category: "Administração" },
  { name: "Auditoria de Contratos & Garantias", level: "Avançado", category: "Administração" },
  { name: "Gestão Contratual de Consórcios", level: "Avançado", category: "Administração" },
  { name: "Análise de Processos & Fluxos", level: "Avançado", category: "Administração" },
  { name: "Gestão de Clientes & SLAs", level: "Avançado", category: "Administração" },

  // Tech / IA
  { name: "Excel Avançado (+ Dashboards/Procs)", level: "Avançado", category: "IA / Ferramentas" },
  { name: "Microsoft Office Completo", level: "Avançado", category: "IA / Ferramentas" },
  { name: "Microsoft Power BI (Análise de Dados)", level: "Avançado", category: "IA / Ferramentas" },
  { name: "Engenharia de Prompts (ChatGPT, Claude, Gemini)", level: "Avançado", category: "IA / Ferramentas" },
  { name: "NotebookLM & Agentes autônomos", level: "Avançado", category: "IA / Ferramentas" },
  { name: "SAP (Sistemas ERP)", level: "Intermediário", category: "IA / Ferramentas" },
  { name: "Suporte Técnico de Hardware / Software", level: "Avançado", category: "IA / Ferramentas" },

  // Soft Skills
  { name: "Trabalho em Equipe", level: "Avançado", category: "Soft Skills" },
  { name: "Comunicação Persuasiva", level: "Avançado", category: "Soft Skills" },
  { name: "Foco em Resultados", level: "Avançado", category: "Soft Skills" },
  { name: "Adaptabilidade & Flexibilidade", level: "Avançado", category: "Soft Skills" },
  { name: "Visão Sistêmica de Operações", level: "Avançado", category: "Soft Skills" },
  { name: "Organização & Detalhismo", level: "Avançado", category: "Soft Skills" }
];

export const languages = [
  { name: "Português", level: "Nativo / Fluente" },
  { name: "Inglês", level: "Intermediário" },
  { name: "Espanhol", level: "Básico" }
];
