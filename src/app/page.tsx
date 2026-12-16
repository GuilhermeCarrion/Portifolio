import Image from "next/image";
import DotField from "@/components/DotField";
import Mark from "@/components/Mark";
import { TechIcon, tech } from "@/components/TechIcons";
import { ArrowIcon, GithubIcon, LinkedinIcon, MailIcon } from "@/components/Icons";

const EMAIL = "guilhermecarrion.dev@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/guilherme-carrion018/";
const GITHUB = "https://github.com/GuilhermeCarrion";

const resolve = [
  ["Menos trabalho repetitivo", "Lembretes, confirmações e relatórios que alguém fazia no braço todo dia viram rotina automática."],
  ["Dados num lugar só", "Planilha, caderno e conversa de WhatsApp viram um sistema em que a informação não se perde."],
  ["Regras que não quebram", "Validação no servidor, transações e controle de acesso: o sistema não deixa o erro humano passar."],
  ["Feito junto com quem usa", "Levantamento, reuniões e testes de aceite com o cliente, do primeiro rascunho até o deploy."],
];

type Case = {
  id: string;
  name: string;
  kind: string;
  status: string;
  live: boolean;
  img: { src: string; w: number; h: number; alt: string };
  problem: string;
  solution: string;
  results: string[];
  robust: string[];
  stack: string[];
  links: { label: string; href: string }[];
  note?: string;
};

const cases: Case[] = [
  {
    id: "moven",
    name: "Moven",
    kind: "Gestão de academias",
    status: "SaaS · em produção",
    live: true,
    img: { src: "/projetos/moven.webp", w: 1600, h: 680, alt: "Painel do Moven com próxima aula, aulas do dia, alunos ativos, faturamento e mensagens enviadas pelo WhatsApp" },
    problem: "A academia controlava alunos, aulas e pacotes em planilhas e cadernos, e a recepção confirmava presença aluno por aluno no WhatsApp.",
    solution: "Agenda, alunos e pacotes de crédito num só sistema. A recorrência do aluno reserva sozinha os próximos 30 dias, e o WhatsApp oficial lembra a aula e pede confirmação 12h antes.",
    results: [
      "No ar numa academia de Araçatuba/SP",
      "Confirmação de presença sem ninguém da equipe ligar",
      "Crédito e validade calculados pelo sistema, não de cabeça",
    ],
    robust: ["Multi-tenant", "Controle de acesso por papel", "Fila de jobs", "Webhooks com HMAC"],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "WhatsApp Cloud API"],
    links: [{ label: "appmoven.com.br", href: "https://appmoven.com.br" }],
    note: "Meu TCC · código privado",
  },
  {
    id: "devlog",
    name: "DevLog",
    kind: "Gestão de projetos pessoal",
    status: "Aberto para todos",
    live: false,
    img: { src: "/projetos/devlog.webp", w: 1600, h: 1000, alt: "Home do DevLog com projetos ativos, tasks, sessões e notas" },
    problem: "Quem estuda e trabalha avança em blocos de horas, perde o fio entre um bloco e outro e, no fim, ainda reescreve tudo no relatório técnico do TCC.",
    solution: "Tasks, sessões de trabalho e canvas num lugar só, misturando Jira, Scrum e Excalidraw. O relatório técnico é gerado direto das tasks.",
    results: [
      "Relatório do TCC em .docx em menos de 1 segundo",
      "Usado por mim e por colegas da faculdade",
      "Qualquer pessoa pode criar conta e usar",
    ],
    robust: ["Monorepo", "Testes automatizados", "CI no GitHub Actions"],
    stack: ["NestJS", "Next.js", "Python", "Prisma", "PostgreSQL"],
    links: [
      { label: "usar o DevLog", href: "https://dev-log-web-one.vercel.app/" },
      { label: "código", href: "https://github.com/GuilhermeCarrion/DevLog" },
    ],
  },
];

const automations = [
  {
    name: "Clínica Vetta",
    href: "https://github.com/GuilhermeCarrion/Clinica-Vetta",
    text: "Agendamento de clínica veterinária por chat. A IA coleta o que falta e recusa datas no passado; a equipe só aprova.",
    flow: ["chat", "n8n", "IA extrai os dados", "equipe aprova"],
    stack: "n8n · Groq · Google Sheets · Next.js",
  },
  {
    name: "SQL Terminal Agent",
    href: "https://github.com/GuilhermeCarrion/SQL-Terminal-Agent",
    text: "Perguntas em português sobre os dados, com o SQL mostrado antes de rodar. Só leitura: comando de escrita é bloqueado.",
    flow: ["pergunta", "SQL gerado", "confirmação", "resposta"],
    stack: "Vercel AI SDK · Groq · Zod · SQLite",
  },
  {
    name: "Blog-AI",
    href: "https://github.com/GuilhermeCarrion/Blog-AI",
    text: "Um agente transforma uma ideia em rascunho de post. Nada é publicado sem aprovação humana.",
    flow: ["ideia", "agente redige", "Zod valida", "humano aprova"],
    stack: "Mastra · Groq · Zod · PostgreSQL",
  },
  {
    name: "API DevOps",
    href: "https://github.com/GuilhermeCarrion/API-DevOps",
    text: "API em Docker e Kubernetes que avisa sozinha no Discord quando cai ou quando a taxa de erro passa de 10%.",
    flow: ["API", "Prometheus", "Grafana", "alerta"],
    stack: "Docker · Kubernetes · Prometheus · Grafana",
  },
];

const steps = [
  ["Entender", "Converso com quem usa e vejo o processo acontecer antes de escrever código."],
  ["Desenhar", "Regras de negócio e dados primeiro; a tela vem depois."],
  ["Automatizar", "O que se repete vira rotina, e o erro manual sai do caminho."],
  ["Entregar", "Testes de aceite, deploy e acompanhamento depois que está no ar."],
];

const stack = [
  ["Linguagens", "TypeScript, JavaScript, Python, PHP, Java, SQL"],
  ["Front e back", "React, Next.js, Angular, Tailwind, Node.js, NestJS, Express, Laravel"],
  ["Dados", "PostgreSQL, Prisma, Drizzle, Redis, SQLite"],
  ["IA e automação", "Vercel AI SDK, Mastra, Groq, Zod, n8n, WhatsApp Cloud API"],
  ["Infra", "Docker, Kubernetes, GitHub Actions, Vercel, Neon, Railway, Prometheus, Grafana"],
];

function Social() {
  return (
    <>
      <a className="icon-btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
      <a className="icon-btn" href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon /></a>
    </>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#conteudo">Pular para o conteúdo</a>
      <header className="nav">
        <div className="wrap nav__in">
          <a className="brand" href="#topo" aria-label="Guilherme Carrion, início">
            <Mark />
            <span className="brand__name" translate="no">Guilherme Carrion</span>
          </a>
          <nav aria-label="Principal">
            <a href="#projetos">Projetos</a>
            <a href="#processo">Processo</a>
            <a href="#contato">Contato</a>
          </nav>
          <div className="nav__cta">
            <a className="nav__icon" href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon size={17} /></a>
            <a className="nav__icon" href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon size={17} /></a>
            <a className="nav__icon nav__icon--solid" href={`mailto:${EMAIL}`} aria-label="Enviar e-mail"><MailIcon size={17} /></a>
          </div>
        </div>
      </header>

      <main id="topo">
        {/* ---------------- hero: o único momento "chamativo" ---------------- */}
        <section className="hero" aria-labelledby="hero-h">
          <DotField className="hero__dots" />
          <div className="wrap hero__in" id="conteudo">
            <h1 id="hero-h">
              <span className="line reveal" style={{ "--i": 0 } as React.CSSProperties}>Sistemas que tiram</span>
              <span className="line reveal" style={{ "--i": 1 } as React.CSSProperties}>o trabalho repetitivo</span>
              <span className="line dim reveal" style={{ "--i": 2 } as React.CSSProperties}>do seu caminho.</span>
            </h1>
            <p className="lead reveal" style={{ "--i": 3 } as React.CSSProperties}>
              Desenvolvedor full stack. Entendo o problema com quem usa, automatizo o que se repete e entrego do
              levantamento ao deploy, com regras que continuam de pé quando o sistema cresce.
            </p>
            <div className="actions reveal" style={{ "--i": 4 } as React.CSSProperties}>
              <a className="btn btn--solid" href="#projetos">Ver projetos<ArrowIcon /></a>
              <a className="btn" href={`mailto:${EMAIL}`}><MailIcon size={16} />Falar comigo</a>
            </div>
            {/* no celular o header não mostra as redes: ficam aqui, logo abaixo dos botões */}
            <ul className="hero__social reveal" style={{ "--i": 4 } as React.CSSProperties} aria-label="Redes">
              <li><a href={GITHUB} target="_blank" rel="noopener noreferrer"><GithubIcon size={16} />GitHub</a></li>
              <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer"><LinkedinIcon size={16} />LinkedIn</a></li>
            </ul>
          </div>
          <ul className="wrap facts reveal" style={{ "--i": 5 } as React.CSSProperties}>
            <li><b>3</b> sistemas próprios em produção</li>
            <li><b>+1 ano</b> em empresa de ERP comercial</li>
            <li><b>ADS</b> formado em 2026</li>
          </ul>
        </section>

        {/* ---------------- o que eu resolvo ---------------- */}
        <section className="section" aria-labelledby="resolve-h">
          <div className="wrap">
            <div className="head">
              <span className="label">O que eu resolvo</span>
              <h2 id="resolve-h">Menos planilha, menos retrabalho, <span className="dim">menos erro.</span></h2>
            </div>
            <ol className="pillars">
              {resolve.map(([t, d], i) => (
                <li key={t} className="in-view">
                  <span className="pillars__n">0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ---------------- projetos: problema → solução → resultado ---------------- */}
        <section className="section" id="projetos" aria-labelledby="projetos-h">
          <div className="wrap">
            <div className="head">
              <span className="label">Projetos</span>
              <h2 id="projetos-h">No ar, <span className="dim">com gente usando.</span></h2>
              <p>Cada um nasceu de um problema real. O que importa é o que mudou depois.</p>
            </div>

            {cases.map((c) => (
              <article key={c.id} className="case in-view" aria-labelledby={`${c.id}-h`}>
                <a className="case__shot" href={c.links[0].href} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
                  <Image src={c.img.src} width={c.img.w} height={c.img.h} alt={c.img.alt} sizes="(max-width: 1200px) 100vw, 1160px" />
                </a>
                <div className="case__head">
                  <div>
                    <div className="case__top">
                      <span className={`status${c.live ? " status--live" : ""}`}>{c.status}</span>
                      <span className="case__kind">{c.kind}</span>
                    </div>
                    <h3 id={`${c.id}-h`}>{c.name}</h3>
                  </div>
                  <div className="case__links">
                    {c.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}<ArrowIcon /></a>
                    ))}
                    {c.note && <span className="case__note">{c.note}</span>}
                  </div>
                </div>

                <dl className="psr">
                  <div><dt>Problema</dt><dd>{c.problem}</dd></div>
                  <div><dt>Solução</dt><dd>{c.solution}</dd></div>
                </dl>

                <div className="case__results">
                  <span className="label">Resultado</span>
                  <ul className="results">
                    {c.results.map((r) => <li key={r}>{r}</li>)}
                  </ul>
                </div>

                <div className="case__foot">
                  <div>
                    <span className="case__cap">Stack</span>
                    <ul className="chips">
                      {c.stack.map((s) => (
                        <li key={s} style={{ "--c": tech[s]?.color } as React.CSSProperties}><TechIcon name={s} />{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <span className="case__cap">Por baixo</span>
                    <ul className="robust">{c.robust.map((r) => <li key={r}>{r}</li>)}</ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------------- automação e IA ---------------- */}
        <section className="section" aria-labelledby="auto-h">
          <div className="wrap">
            <div className="head">
              <span className="label">Automação e IA</span>
              <h2 id="auto-h">Tarefas repetitivas, <span className="dim">de ponta a ponta.</span></h2>
              <p>Projetos menores, cada um automatizando um fluxo inteiro.</p>
            </div>
            <ul className="autos">
              {automations.map((a) => (
                <li key={a.name} className="in-view">
                  <a href={a.href} target="_blank" rel="noopener noreferrer">
                    <h3>{a.name}<ArrowIcon /></h3>
                    <p>{a.text}</p>
                    <ol className="flow" aria-label="Fluxo">
                      {a.flow.map((f) => <li key={f}>{f}</li>)}
                    </ol>
                    <span className="autos__stack">{a.stack}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- como eu trabalho ---------------- */}
        <section className="section" id="processo" aria-labelledby="processo-h">
          <div className="wrap">
            <div className="head">
              <span className="label">Processo</span>
              <h2 id="processo-h">Do problema <span className="dim">ao deploy.</span></h2>
            </div>
            <ol className="steps">
              {steps.map(([t, d]) => (
                <li key={t} className="in-view"><h3>{t}</h3><p>{d}</p></li>
              ))}
            </ol>
            <dl className="stack">
              {stack.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------------- contato ---------------- */}
        <section className="contact" id="contato" aria-labelledby="contato-h">
          <div className="wrap">
            <h2 id="contato-h" className="in-view">Tem um processo que dá pra <span className="dim">automatizar?</span></h2>
            <p className="in-view">
              Procuro vagas de Desenvolvedor, Engenheiro de Software, AI Engineer e Forward Deployed Engineer.
            </p>
            <div className="actions in-view">
              <a className="btn btn--solid btn--lg" href={`mailto:${EMAIL}`}><MailIcon size={18} />{EMAIL}</a>
              <Social />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__in">
          <span className="footer__brand"><Mark size={16} />© 2026 Guilherme Carrion</span>
          <a href="#topo">Voltar ao topo ↑</a>
        </div>
      </footer>
    </>
  );
}
