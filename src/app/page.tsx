import Image, { getImageProps } from "next/image";
import DotField from "@/components/DotField";
import Mark from "@/components/Mark";
import ProjectDialog from "@/components/ProjectDialog";
import { GithubIcon, InstagramIcon, LinkedinIcon, MailIcon, WhatsappIcon } from "@/components/Icons";
import { areas, experiments, projects, type Img, type Project } from "@/content/projetos";

const EMAIL = "guilhermecarrion.dev@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/guilherme-carrion018/";
const GITHUB = "https://github.com/GuilhermeCarrion";
const INSTAGRAM = "https://www.instagram.com/carrionguilherme/";
const PHONE = "(18) 99686-0304";
const WHATSAPP = `https://wa.me/5518996860304?text=${encodeURIComponent("Oi, Guilherme! Vi seu portfólio e queria conversar sobre um projeto.")}`;

const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
const [feature, ...others] = projects;

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const imgProps = (i: Img, sizes: string) => ({ src: i.src, width: i.w, height: i.h, alt: i.alt, sizes });

// Capa com recorte próprio no celular (ex.: a conversa do WhatsApp no lugar do painel inteiro)
function Cover({ p, sizes }: { p: Project; sizes: string }) {
  if (!p.cover) return <div className="soon"><span>Imagens em breve</span></div>;
  if (!p.coverMobile) return <Image {...imgProps(p.cover, sizes)} alt={p.cover.alt} />;
  const { props: { srcSet: desktop } } = getImageProps(imgProps(p.cover, sizes));
  const { props: { srcSet: mobile, ...rest } } = getImageProps(imgProps(p.coverMobile, sizes));
  return (
    <picture>
      {/* com imagens sem otimização não há srcSet: cai para o src de cada recorte */}
      <source media="(min-width: 861px)" srcSet={desktop ?? p.cover.src} />
      <img {...rest} alt={p.cover.alt} srcSet={mobile ?? p.coverMobile.src} />
    </picture>
  );
}

const reveal = (i: number) => ({ "--i": i }) as React.CSSProperties;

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
          <nav aria-label="Seções">
            <a href="#projetos">Projetos</a>
            <a href="#ajuda">Como ajudo</a>
            <a href="#contato">Contato</a>
          </nav>
          <div className="nav__cta">
            <a className="nav__icon" href={INSTAGRAM} {...ext} aria-label="Instagram"><InstagramIcon size={17} /></a>
            <a className="nav__icon" href={LINKEDIN} {...ext} aria-label="LinkedIn"><LinkedinIcon size={17} /></a>
            <a className="btn btn--solid btn--sm" href={WHATSAPP} {...ext}><WhatsappIcon size={16} />Conversar</a>
          </div>
        </div>
      </header>

      <main id="conteudo">
        {/* ---------------- hero ---------------- */}
        <section className="hero" id="topo" aria-labelledby="hero-h">
          <DotField className="hero__dots" />
          <div className="wrap hero__in">
            <h1 id="hero-h">
              <span className="line reveal" style={reveal(0)}>Sistemas que tiram</span>
              <span className="line reveal" style={reveal(1)}>o trabalho repetitivo</span>
              <span className="line dim reveal" style={reveal(2)}>do seu caminho.</span>
            </h1>
            <p className="lead reveal" style={reveal(3)}>
              Sites, sistemas e automações para pequenas empresas, do primeiro papo até estar no ar.
            </p>
            <div className="actions reveal" style={reveal(4)}>
              <a className="btn btn--solid" href="#projetos">Ver projetos</a>
              <a className="btn" href={WHATSAPP} {...ext}><WhatsappIcon size={16} /><span><span className="only-wide">Chamar no </span>WhatsApp</span></a>
            </div>
            {/* no celular o header não mostra as redes: ficam aqui, logo abaixo dos botões */}
            <ul className="hero__social reveal" style={reveal(4)} aria-label="Redes">
              <li><a href={INSTAGRAM} {...ext}><InstagramIcon size={16} />Instagram</a></li>
              <li><a href={LINKEDIN} {...ext}><LinkedinIcon size={16} />LinkedIn</a></li>
            </ul>
          </div>
        </section>

        {/* ---------------- como posso ajudar: cada área aponta para a prova ---------------- */}
        <section className="section" id="ajuda" aria-labelledby="ajuda-h">
          <div className="wrap">
            <h2 id="ajuda-h" className="title">Como posso ajudar</h2>
            <ul className="areas">
              {areas.map((a) => (
                <li key={a.title}>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                  <a className="areas__proof" href={`#${a.proof}`}>Ver {byId[a.proof].name}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------------- projetos ---------------- */}
        <section className="section" id="projetos" aria-labelledby="projetos-h">
          <div className="wrap">
            <h2 id="projetos-h" className="title">Projetos no ar</h2>
            <p className="intro">Cada um começou com um problema de verdade. Abra para ver o que mudou e como foi feito.</p>

            <a className="pcard pcard--feature" href={`#${feature.id}`}>
              <div className="pcard__shot"><Cover p={feature} sizes="(max-width: 860px) 100vw, 1160px" /></div>
              <div className="pcard__body">
                <div>
                  <div className="pcard__meta">
                    <span className={`status${feature.live ? " status--live" : ""}`}>{feature.status}</span>
                    <span>{feature.area}</span>
                  </div>
                  <h3>{feature.name}</h3>
                  <p className="pcard__summary">{feature.summary}</p>
                </div>
                <div className="pcard__side">
                  <ul className="pcard__highlights">
                    {feature.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                  <span className="pcard__open">Ver o projeto</span>
                </div>
              </div>
            </a>

            <div className="pgrid">
              {others.map((p) => (
                <a key={p.id} className="pcard" href={`#${p.id}`}>
                  <div className="pcard__shot"><Cover p={p} sizes="(max-width: 860px) 100vw, 572px" /></div>
                  <div className="pcard__meta">
                    <span className={`status${p.live ? " status--live" : ""}`}>{p.status}</span>
                    <span>{p.area}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p className="pcard__summary">{p.summary}</p>
                  <p className="pcard__proof">{p.highlights[0]}</p>
                  <span className="pcard__open">Ver o projeto</span>
                </a>
              ))}

              <div className="experiments">
                <h3>Outros experimentos</h3>
                <p>Projetos menores de IA e infraestrutura, com o código aberto no GitHub.</p>
                <ul>
                  {experiments.map((e) => (
                    <li key={e.name}>
                      <a href={e.href} {...ext}>
                        <strong>{e.name}</strong>
                        <span>{e.text}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- contato ---------------- */}
        <section className="contact" id="contato" aria-labelledby="contato-h">
          <div className="wrap contact__in">
            <div>
              <h2 id="contato-h">Tem um processo que dá pra automatizar?</h2>
              <p>Conte como o seu negócio funciona hoje. Eu mostro o que dá pra tirar das suas mãos.</p>
            </div>
            <ul className="channels">
              <li>
                <a className="channels__main" href={WHATSAPP} {...ext}>
                  <WhatsappIcon size={20} /><span>WhatsApp</span><span className="channels__value">{PHONE}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`}>
                  <MailIcon size={20} /><span>E-mail</span><span className="channels__value">{EMAIL}</span>
                </a>
              </li>
              <li>
                <a href={INSTAGRAM} {...ext}>
                  <InstagramIcon size={20} /><span>Instagram</span><span className="channels__value">@CarrionGuilherme</span>
                </a>
              </li>
              <li>
                <a href={LINKEDIN} {...ext}>
                  <LinkedinIcon size={20} /><span>LinkedIn</span><span className="channels__value">guilherme-carrion018</span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__in">
          <span className="footer__brand"><Mark size={16} />© 2026 Guilherme Carrion</span>
          <a className="footer__gh" href={GITHUB} {...ext}><GithubIcon size={16} />GitHub</a>
          <a href="#topo">Voltar ao topo</a>
        </div>
      </footer>

      <ProjectDialog projects={projects} />
    </>
  );
}
