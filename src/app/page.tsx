import TerminalBackground from "@/components/TerminalBackground";
import { GithubIcon, LinkedinIcon, MailIcon } from "@/components/SocialIcons";

const EMAIL = "mailto:contato@guilhermecarrion.example"; // ponytail: e-mail provisório, trocar pelo real
const GITHUB = "https://github.com/GuilhermeCarrion";
const LINKEDIN = "#"; // ponytail: colocar o link do LinkedIn

const regras = [
  ["agendar", "Debita o crédito na mesma transação", "Confere aluno ativo, aula aberta, vaga e pacote com crédito. Sem pacote, a API responde 409."],
  ["cancelar", "Estorna só com 2h de antecedência", "Devolve o crédito e reativa o pacote esgotado. Em cima da hora, o crédito fica."],
  ["remarcar", "Leva o mesmo crédito", "Fecha o agendamento antigo e cria o novo sem débito extra."],
  ["papéis", "RBAC lido do banco a cada pedido", "Admin e gestor cuidam da gestão; professor, de aulas e presença. Revogar vale na hora."],
  ["academias", "Multi-tenant por academyId", "Cada academia só vê os próprios dados; CPF é único dentro dela."],
  ["whatsapp", "Fila de jobs com worker", "node-cron a cada minuto, confirmação 12h antes, 3 tentativas. Hoje roda com mock; falta a Cloud API da Meta."],
];

const stack = [
  ["Next.js 16", "App Router e API Routes"],
  ["React + TypeScript", "Telas e tipos de ponta a ponta"],
  ["Prisma", "20 migrations no Moven"],
  ["PostgreSQL", "Neon em produção, Supabase em dev"],
  ["Zod", "Mesmo schema no front e no back"],
  ["TanStack Query", "Cache e estado do servidor"],
  ["React Hook Form", "Formulários com validação"],
  ["JWT + bcrypt", "Login e sessões"],
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a className="logo" href="#topo">gc_</a>
          <nav aria-label="Principal">
            <ul>
              <li><a href="#projetos">projetos</a></li>
              <li><a href="#moven">moven</a></li>
              <li><a href="#stack">stack</a></li>
              <li><a href="#contato">contato</a></li>
            </ul>
          </nav>
          <a className="btn" href={EMAIL}>enviar e-mail</a>
        </div>
      </header>

      <main id="topo">
        <section className="hero" aria-labelledby="hero-h">
          <div className="hero__bg"><TerminalBackground /></div>
          <div className="hero__text">
            <p className="prompt"><b>guilherme@carrion</b>:~$ whoami</p>
            <h1 id="hero-h">Guilherme Carrion<span className="cursor" aria-hidden="true" /></h1>
            <p className="hero__lead">Desenvolvedor full-stack. Faço sistemas de gestão do banco ao deploy, em Next.js, Prisma e PostgreSQL.</p>
            <div className="hero__actions">
              <a className="btn btn--solid" href="#projetos">ver projetos</a>
            </div>
            <ul className="social" aria-label="Contato">
              <li><a className="btn" href={GITHUB} target="_blank" rel="noopener noreferrer"><GithubIcon />github</a></li>
              <li><a className="btn" href={LINKEDIN} target="_blank" rel="noopener noreferrer"><LinkedinIcon />linkedin</a></li>
              <li><a className="btn" href={EMAIL}><MailIcon />e-mail</a></li>
            </ul>
          </div>
        </section>

        <section className="section" id="projetos" aria-labelledby="projetos-h">
          <div className="wrap">
            <div className="section__head">
              <span className="prompt">~$ ls produtos/</span>
              <h2 id="projetos-h">Produtos</h2>
            </div>
            <div className="projects">
              <article className="term">
                <div className="term__bar"><i /><i /><i /><span>~/produtos/moven</span></div>
                <div className="term__body">
                  <h3>Moven</h3>
                  <span className="tag tag--live">no ar · TCC 2026</span>
                  <p>Sistema de gestão para estúdios de Bungee Fitness: alunos, professores, planos com créditos, agenda de aulas e lembretes por WhatsApp.</p>
                  <ul className="list">
                    <li>Arquitetura controller → service → repository</li>
                    <li>Créditos debitados e estornados em transação</li>
                    <li>Multi-tenant e controle de acesso por papel</li>
                  </ul>
                  <ul className="chips">{["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Zod"].map((t) => <li key={t}>{t}</li>)}</ul>
                  <div className="links">
                    <a href="https://appmoven.com.br">appmoven.com.br</a>
                    <a href="https://github.com/GuilhermeCarrion/Moven">código no github</a>
                    <a href="#moven">como funciona</a>
                  </div>
                </div>
              </article>
              {/* ponytail: catálogo e devLog sem detalhes até os repositórios chegarem */}
              {["catalogo", "devlog"].map((p) => (
                <article className="term" key={p}>
                  <div className="term__bar"><i /><i /><i /><span>~/produtos/{p}</span></div>
                  <div className="term__body">
                    <h3>{p === "devlog" ? "devLog" : "Catálogo"}</h3>
                    <span className="tag">em breve</span>
                    <p className="soon">Detalhes chegando.</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="moven" aria-labelledby="moven-h">
          <div className="wrap">
            <div className="section__head">
              <span className="prompt">~$ moven --regras</span>
              <h2 id="moven-h">Como o Moven funciona</h2>
              <p>As regras de negócio ficam no servidor. O front só mostra o resultado.</p>
            </div>
            <div className="term">
              <div className="term__bar"><i /><i /><i /><span>docs/funcionalidades-e-regras.md</span></div>
              <dl className="term__body output">
                {regras.map(([cmd, title, detail]) => (
                  <div key={cmd}>
                    <dt>{cmd}</dt>
                    <dd>{title}<small>{detail}</small></dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="section" id="stack" aria-labelledby="stack-h">
          <div className="wrap">
            <div className="section__head">
              <span className="prompt">~$ cat package.json</span>
              <h2 id="stack-h">Stack</h2>
            </div>
            <ul className="stack">
              {stack.map(([name, note]) => <li key={name}><b>{name}</b><span>{note}</span></li>)}
            </ul>
          </div>
        </section>

        <section className="section contact" id="contato" aria-labelledby="contato-h">
          <div className="hero__bg"><TerminalBackground brightness={0.3} pageLoadAnimation={false} /></div>
          <div className="wrap contact__text">
            <span className="prompt">~$ mail guilherme</span>
            <h2 id="contato-h">Vamos conversar<span className="cursor" aria-hidden="true" /></h2>
            <div className="hero__actions">
              <a className="btn btn--solid" href={EMAIL}>enviar e-mail</a>
              <a className="btn" href={GITHUB}>github</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <span>© 2026 Guilherme Carrion</span>
          <span>fundo: Faulty Terminal, React Bits</span>
        </div>
      </footer>
    </>
  );
}
