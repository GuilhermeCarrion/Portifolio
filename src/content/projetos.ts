// Conteúdo dos projetos: o card mostra o resumo, o modal mostra as duas camadas
// ("O que mudou" para quem contrata, "Por dentro" para quem é dev).

export type Img = { src: string; w: number; h: number; alt: string };
export type Shot = Img & { caption: string };
export type Link = { label: string; href: string };

export type Project = {
  id: string; // também é o endereço do modal: /#moven
  name: string;
  area: string;
  status: string;
  live: boolean;
  summary: string; // a frase do card
  highlights: string[]; // 1 a 3 provas curtas no card
  cover: Img | null; // null = imagens ainda não chegaram
  coverMobile?: Img; // recorte legível para o celular
  gallery: Shot[];
  before: string;
  after: string;
  results: string[];
  inside: {
    intro: string;
    points: { title: string; text: string }[];
    flow?: string[];
    stack: string[];
  };
  links: Link[];
  note?: string;
};

export const projects: Project[] = [
  {
    id: "moven",
    name: "Moven",
    area: "Sistema para academias",
    status: "No ar",
    live: true,
    summary: "A recepção parou de confirmar aula aluno por aluno no WhatsApp.",
    highlights: [
      "Confirma a presença pelo WhatsApp 12h antes da aula, sozinho",
      "Reserva os próximos 30 dias de quem tem horário fixo",
      "Crédito e validade de cada pacote calculados pelo sistema",
    ],
    cover: { src: "/projetos/moven.webp", w: 1600, h: 680, alt: "Painel do Moven com a próxima aula, as aulas do dia, alunos ativos, faturamento e as últimas mensagens do WhatsApp" },
    coverMobile: { src: "/projetos/moven-detalhe.webp", w: 800, h: 955, alt: "Conversa no WhatsApp em que o Moven lembra a aula e a aluna confirma a presença com um toque" },
    gallery: [
      { src: "/projetos/moven/painel.webp", w: 1600, h: 900, alt: "Painel do dia no Moven", caption: "O dia da academia numa tela: próxima aula, lotação, faturamento e as últimas mensagens." },
      { src: "/projetos/moven/whatsapp.webp", w: 1600, h: 900, alt: "Conversa do WhatsApp com lembrete de aula e botões Confirmar e Cancelar", caption: "O aluno recebe o lembrete e confirma ou cancela pelo próprio WhatsApp." },
      { src: "/projetos/moven/agenda.webp", w: 1600, h: 900, alt: "Agenda mensal e aulas do dia com lotação", caption: "Agenda com capacidade por aula: a vaga volta sozinha quando alguém cancela." },
      { src: "/projetos/moven/presenca.webp", w: 1600, h: 900, alt: "Chamada da aula com alunos confirmados e botões Presente e Faltou", caption: "Chamada em segundos, já com quem confirmou pelo WhatsApp." },
      { src: "/projetos/moven/creditos.webp", w: 1600, h: 900, alt: "Plano mensal de 8 aulas e carteirinha da aluna com 6 de 8 créditos", caption: "Pacotes de crédito com validade, sem conta de cabeça." },
      { src: "/projetos/moven/mensagens.webp", w: 1600, h: 900, alt: "Caixa de mensagens do WhatsApp dentro do sistema", caption: "As conversas do WhatsApp da academia dentro do sistema, ligadas à ficha de cada aluno." },
    ],
    before: "Alunos, aulas e pacotes em planilha e caderno. A recepção mandava mensagem para cada aluno confirmar a aula e contava os créditos na mão.",
    after: "Agenda, alunos e pacotes num sistema só. O WhatsApp oficial lembra a aula e pede confirmação; quando alguém cancela, a vaga e o crédito voltam sozinhos.",
    results: [
      "No ar numa academia de Araçatuba/SP",
      "Confirmação de presença sem ninguém da equipe ligar",
      "Crédito e validade calculados pelo sistema, não de cabeça",
    ],
    inside: {
      intro: "Um SaaS feito para várias academias desde o primeiro dia, com o WhatsApp oficial como canal principal com o aluno.",
      points: [
        { title: "Multi-tenant", text: "Cada academia tem seus dados isolados, com visual e regras próprias, no mesmo sistema." },
        { title: "Acesso por papel", text: "Equipe e aluno entram no mesmo sistema e cada um só vê e faz o que o seu papel permite." },
        { title: "Fila de jobs", text: "Lembretes e reservas recorrentes rodam em fila, com reenvio automático quando uma mensagem falha." },
        { title: "Webhooks com HMAC", text: "As respostas do WhatsApp chegam por webhook assinado; o que não confere a assinatura é descartado." },
      ],
      stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "WhatsApp Cloud API"],
    },
    links: [{ label: "appmoven.com.br", href: "https://appmoven.com.br" }],
    note: "Meu TCC. O código é privado.",
  },
  {
    id: "saintsmoke",
    name: "SaintSmoke",
    area: "Catálogo com pedidos",
    status: "No ar",
    live: true,
    summary: "O cliente monta o pedido no catálogo e ele chega pronto no WhatsApp da loja.",
    highlights: ["Painel do gestor com pedidos, estoque e lucro"],
    cover: null,
    gallery: [],
    before: "Pedidos soltos no WhatsApp, alguns sem resposta, e o estoque controlado na mão.",
    after: "Um catálogo online em que o cliente escolhe o produto e a variação e cai no WhatsApp com o pedido escrito. O gestor acompanha pedidos, estoque e vendas num painel.",
    results: [
      "No ar desde agosto de 2026, feito para um cliente",
      "Nenhum pedido fica sem resposta",
      "Estoque atualizado sem conta manual",
    ],
    inside: {
      intro: "Catálogo público rápido e um painel administrativo para o dono da loja, com custo de hospedagem baixo.",
      points: [
        { title: "Pedido pelo WhatsApp", text: "O carrinho vira uma mensagem pronta, sem o cliente precisar digitar nada." },
        { title: "Estoque e vendas", text: "O painel controla o estoque e mostra um resumo de vendas e lucro." },
        { title: "Custo sob controle", text: "Imagens sem uso são apagadas sozinhas do armazenamento para a conta não crescer." },
      ],
      stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Neon", "Tailwind", "Vercel"],
    },
    links: [{ label: "saintsmoke.com.br", href: "https://saintsmoke.com.br" }],
    note: "O código é privado.",
  },
  {
    id: "devlog",
    name: "DevLog",
    area: "Gestão de projetos",
    status: "Aberto para todos",
    live: false,
    summary: "Tarefas, sessões de trabalho e o relatório técnico do TCC num lugar só.",
    highlights: ["Relatório do TCC em .docx em menos de 1 segundo"],
    cover: { src: "/projetos/devlog.webp", w: 1600, h: 1000, alt: "Tela inicial do DevLog com projetos ativos, tasks, sessões e notas" },
    gallery: [
      { src: "/projetos/devlog/inicio.webp", w: 1600, h: 900, alt: "Tela inicial do DevLog", caption: "Os projetos ativos e um atalho para começar uma sessão de trabalho." },
      { src: "/projetos/devlog/projeto.webp", w: 1600, h: 900, alt: "Projeto com lista de tasks, calculadora de preço e notas", caption: "Cada projeto com suas tasks, status, prioridade e uma calculadora de preço." },
      { src: "/projetos/devlog/task.webp", w: 1600, h: 900, alt: "Formulário de nova task", caption: "A descrição de cada task já vira a justificativa do relatório." },
    ],
    before: "Quem estuda e trabalha avança em blocos de horas, perde o fio entre um bloco e outro e, no fim, ainda reescreve tudo no relatório técnico.",
    after: "Tasks, sessões de trabalho e canvas num lugar só, misturando Jira, Scrum e Excalidraw. O relatório técnico sai pronto a partir das tasks.",
    results: [
      "Relatório do TCC em .docx em menos de 1 segundo",
      "Usado por mim e por colegas da faculdade",
      "Qualquer pessoa pode criar conta e usar",
    ],
    inside: {
      intro: "Um monorepo com API, front e um serviço em Python só para gerar os documentos.",
      points: [
        { title: "Monorepo", text: "API em NestJS, front em Next.js e o gerador de .docx em Python no mesmo repositório." },
        { title: "Testes e CI", text: "Testes automatizados rodando no GitHub Actions a cada push." },
      ],
      stack: ["NestJS", "Next.js", "Python", "Prisma", "PostgreSQL", "GitHub Actions"],
    },
    links: [
      { label: "Usar o DevLog", href: "https://dev-log-web-one.vercel.app/" },
      { label: "Código no GitHub", href: "https://github.com/GuilhermeCarrion/DevLog" },
    ],
  },
  {
    id: "clinica-vetta",
    name: "Clínica Vetta",
    area: "Agendamento com IA",
    status: "Projeto de estudo",
    live: false,
    summary: "Agendamento de clínica veterinária por chat. A IA organiza o pedido e a equipe só aprova.",
    highlights: ["Datas no passado e dados faltando são barrados antes de chegar na equipe"],
    cover: null,
    gallery: [],
    before: "Agendar por mensagem é um vai e volta: falta o nome do animal, o horário não existe, alguém precisa copiar tudo para a planilha.",
    after: "O cliente conversa com o chat. A automação extrai os dados, confere o que falta e deixa o pedido pronto numa planilha que a equipe já usa, só esperando a aprovação.",
    results: [
      "Nenhum agendamento entra sem aprovação humana",
      "Ninguém copia dado de conversa para planilha",
      "Datas no passado recusadas automaticamente",
    ],
    inside: {
      intro: "Um fluxo de ponta a ponta no n8n, com a IA só na parte de entender a conversa.",
      flow: ["chat", "n8n", "IA extrai os dados", "equipe aprova"],
      points: [
        { title: "IA com limite", text: "O modelo só extrai e valida campos; quem decide é a equipe." },
        { title: "Planilha como base", text: "Os pedidos vão para o Google Sheets, que qualquer pessoa da equipe consegue abrir." },
      ],
      stack: ["n8n", "Groq", "Google Sheets", "Next.js"],
    },
    links: [{ label: "Código no GitHub", href: "https://github.com/GuilhermeCarrion/Clinica-Vetta" }],
  },
];

export const experiments: { name: string; text: string; href: string }[] = [
  { name: "SQL Terminal Agent", text: "Perguntas em português viram SQL, mostrado antes de rodar e só de leitura.", href: "https://github.com/GuilhermeCarrion/SQL-Terminal-Agent" },
  { name: "Blog-AI", text: "Um agente transforma uma ideia em rascunho de post; nada sai sem aprovação.", href: "https://github.com/GuilhermeCarrion/Blog-AI" },
  { name: "API DevOps", text: "API em Docker e Kubernetes que avisa no Discord quando cai ou erra demais.", href: "https://github.com/GuilhermeCarrion/API-DevOps" },
];

export const areas: { title: string; text: string; proof: string }[] = [
  { title: "Sites e catálogos", text: "Um site que mostra seus produtos e recebe pedido direto no WhatsApp.", proof: "saintsmoke" },
  { title: "Sistemas sob medida", text: "Agenda, clientes e cobrança num lugar só, do jeito que o seu negócio funciona.", proof: "moven" },
  { title: "Automação e IA", text: "Lembrete, confirmação e atendimento que acontecem sem ninguém apertar botão.", proof: "clinica-vetta" },
  { title: "Organização e gestão", text: "Tarefas, horas e relatórios sem retrabalho.", proof: "devlog" },
];
