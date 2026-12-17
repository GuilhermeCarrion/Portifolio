"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Project } from "@/content/projetos";
import { ArrowIcon } from "./Icons";
import { TechIcon, tech } from "./TechIcons";

/*
  Um único <dialog> para todos os projetos. Cada projeto tem endereço próprio
  (/#moven): o card empurra uma entrada no histórico, então o botão voltar do
  celular fecha o modal; abrir o link direto também funciona.
*/

type Tab = "mudou" | "dentro";

export default function ProjectDialog({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [id, setId] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("mudou");
  const [slide, setSlide] = useState(0);
  // espelho do slide para os efeitos lerem sem depender dele
  const slideRef = useRef(0);
  const idRef = useRef<string | null>(null);
  const project = projects.find((p) => p.id === id) ?? null;

  // o hash manda: abrir pelo card, pelo link direto ou voltar no histórico
  useEffect(() => {
    const ids = new Set(projects.map((p) => p.id));
    const sync = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      const next = ids.has(h) ? h : null;
      // outro projeto (ex.: link com hash com o modal aberto) começa do início
      if (next !== idRef.current) {
        idRef.current = next;
        slideRef.current = 0;
        setSlide(0);
        setTab("mudou");
      }
      setId(next);
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element).closest?.("a[href^='#']");
      const h = a?.getAttribute("href")?.slice(1);
      if (!h || !ids.has(h)) return;
      e.preventDefault();
      history.pushState({ dialog: true }, "", `#${h}`);
      sync();
    };
    sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
      document.removeEventListener("click", onClick);
    };
  }, [projects]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (id && !d.open) {
      setTab("mudou");
      setSlide(0);
      d.showModal();
      d.scrollTop = 0;
    } else if (!id && d.open) {
      d.close();
    }
  }, [id]);

  // A galeria é desmontada ao trocar de aba ou de projeto. Ao voltar, ela
  // nasce no início, então reposiciona no slide que o contador mostra.
  useLayoutEffect(() => {
    const g = galleryRef.current;
    if (g && tab === "mudou") g.scrollTo({ left: slideRef.current * g.clientWidth, behavior: "instant" });
  }, [tab, id]);

  const close = useCallback(() => {
    if (history.state?.dialog) history.back();
    else {
      history.replaceState(null, "", location.pathname + location.search);
      setId(null);
    }
  }, []);

  const go = (dir: number) => {
    const g = galleryRef.current;
    if (!g) return;
    g.scrollBy({ left: dir * g.clientWidth, behavior: "smooth" });
  };
  const onScroll = () => {
    const g = galleryRef.current;
    if (!g) return;
    slideRef.current = Math.round(g.scrollLeft / g.clientWidth);
    setSlide(slideRef.current);
  };

  return (
    <dialog
      ref={ref}
      className="pd"
      aria-labelledby="pd-title"
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      {project && (
        <div className="pd__panel">
          <header className="pd__head">
            <div className="pd__title">
              <h2 id="pd-title">{project.name}</h2>
              <span className="pd__area">{project.area}</span>
              <span className={`status${project.live ? " status--live" : ""}`}>{project.status}</span>
            </div>
            <button type="button" className="pd__close" onClick={close} aria-label="Fechar">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
            <div className="pd__tabs" role="tablist" aria-label="Seções do projeto">
              {([["mudou", "O que mudou"], ["dentro", "Por dentro"]] as const).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  id={`pd-tab-${k}`}
                  aria-selected={tab === k}
                  aria-controls={`pd-panel-${k}`}
                  tabIndex={tab === k ? 0 : -1}
                  onClick={() => setTab(k)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                      const next = tab === "mudou" ? "dentro" : "mudou";
                      setTab(next);
                      document.getElementById(`pd-tab-${next}`)?.focus();
                    }
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </header>

          {tab === "mudou" ? (
            <div className="pd__body" role="tabpanel" id="pd-panel-mudou" aria-labelledby="pd-tab-mudou">
              {project.gallery.length > 0 ? (
                <div className="gallery">
                  <div key={project.id} className="gallery__track" ref={galleryRef} onScroll={onScroll} tabIndex={0} aria-label="Imagens do projeto">
                    {project.gallery.map((s, i) => (
                      <figure key={s.src} className="gallery__item" aria-label={`${i + 1} de ${project.gallery.length}`}>
                        <Image src={s.src} width={s.w} height={s.h} alt={s.alt} sizes="(max-width: 860px) 100vw, 960px" />
                        <figcaption>{s.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                  {project.gallery.length > 1 && (
                    <div className="gallery__nav">
                      <span className="gallery__count">{slide + 1} de {project.gallery.length}</span>
                      <button type="button" onClick={() => go(-1)} disabled={slide === 0} aria-label="Imagem anterior">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
                      </button>
                      <button type="button" onClick={() => go(1)} disabled={slide === project.gallery.length - 1} aria-label="Próxima imagem">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="soon soon--wide"><span>As imagens deste projeto chegam em breve.</span></div>
              )}

              <div className="pd__story">
                <div>
                  <h3>Antes</h3>
                  <p>{project.before}</p>
                </div>
                <div>
                  <h3>Agora</h3>
                  <p>{project.after}</p>
                </div>
              </div>

              <ul className="pd__results" aria-label="Resultados">
                {project.results.map((r) => <li key={r}>{r}</li>)}
              </ul>

              <Links project={project} />
            </div>
          ) : (
            <div className="pd__body" role="tabpanel" id="pd-panel-dentro" aria-labelledby="pd-tab-dentro">
              <p className="pd__intro">{project.inside.intro}</p>
              {project.inside.flow && (
                <ol className="flow" aria-label="Fluxo">
                  {project.inside.flow.map((f) => <li key={f}>{f}</li>)}
                </ol>
              )}
              <dl className="pd__points">
                {project.inside.points.map((pt) => (
                  <div key={pt.title}><dt>{pt.title}</dt><dd>{pt.text}</dd></div>
                ))}
              </dl>
              <ul className="chips" aria-label="Tecnologias">
                {project.inside.stack.map((s) => (
                  <li key={s} style={{ "--c": tech[s]?.color } as React.CSSProperties}><TechIcon name={s} />{s}</li>
                ))}
              </ul>
              <Links project={project} />
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}

function Links({ project }: { project: Project }) {
  return (
    <div className="pd__links">
      {project.links.map((l, i) => (
        <a key={l.href} className={`btn${i === 0 ? " btn--solid" : ""}`} href={l.href} target="_blank" rel="noopener noreferrer">
          {l.label}<ArrowIcon />
        </a>
      ))}
      {project.note && <span className="pd__note">{project.note}</span>}
    </div>
  );
}
