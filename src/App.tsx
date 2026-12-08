import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  portfolioProfiles,
  recommendations,
  type ContentBlock,
  type PortfolioItem,
  type ProfileId,
} from "./data/portfolio";
import {
  dinosaurArtist,
  dinosaurArtistUrl,
  dinosaurs,
  PrehistoricGroup,
} from "./data/dinosaurs";
import { formatPeriod, resumeData } from "./data/resume";
import { ResumePage } from "./resume/ResumePage";
import { openResumePdf } from "./resume/createResumePdf";

function renderBlock(block: ContentBlock, onResumeClick: () => void): ReactNode {
  if (block.type === "paragraph") return <p key={block.text}>{block.text}</p>;

  if (block.type === "project") {
    const external = block.url?.startsWith("http");
    const content = (
      <>
        <span>{block.number}</span>
        <strong>{block.title}</strong>
        <small>{block.meta}</small>
        <b aria-hidden="true">↗</b>
      </>
    );

    return block.url ? (
      <a
        className="modal-project"
        href={block.url}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        key={block.number}
      >
        {content}
      </a>
    ) : (
      <div className="modal-project" key={block.number}>{content}</div>
    );
  }

  const isResumeLink = block.url === "/curriculo.pdf";
  return (
    <a
      className="modal-action"
      href={block.url}
      target={block.external ? "_blank" : undefined}
      rel={block.external ? "noreferrer" : undefined}
      onClick={isResumeLink ? (event) => {
        event.preventDefault();
        onResumeClick();
      } : undefined}
      key={block.url}
    >
      {block.label}<span aria-hidden="true">↗</span>
    </a>
  );
}

function PortfolioModal({
  item,
  onClose,
  onResumeClick,
}: {
  item: PortfolioItem | null;
  onClose: () => void;
  onResumeClick: () => void;
}): ReactNode {
  return (
    <div className={`modal${item ? " is-open" : ""}`} aria-hidden={!item}>
      <button className="modal-backdrop" type="button" onClick={onClose} aria-label="Fechar janela" />
      <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Fechar">×</button>
        {item && (
          <>
            <p className="eyebrow">{item.kicker}</p>
            <h2 id="modal-title">{item.title}</h2>
            <div className="modal-body">
              {item.blocks.map((block) => renderBlock(block, onResumeClick))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}

function RecommendationsModal({
  index,
  onChange,
  onClose,
}: {
  index: number;
  onChange: (nextIndex: number) => void;
  onClose: () => void;
}): ReactNode {
  return (
    <div className="modal is-open" aria-hidden="false">
      <button className="modal-backdrop" type="button" onClick={onClose} aria-label="Fechar janela" />
      <section className="modal-card recommendations-modal" role="dialog" aria-modal="true" aria-labelledby="recommendations-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Fechar">×</button>
        <p className="eyebrow">cartas / recomendações</p>
        <h2 id="recommendations-title">Quem já trabalhou comigo</h2>
        <div className="recommendation-deck" aria-live="polite">
          {recommendations.map((card, cardIndex) => {
            const offset = (cardIndex - index + recommendations.length) % recommendations.length;
            return (
              <article
                className={`recommendation-card recommendation-card--${offset}`}
                key={card.name}
                aria-hidden={offset !== 0}
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/recommendations/${card.image.src}`}
                  alt={card.image.alt}
                />
                <div className="recommendation-card__content">
                  <p className="recommendation-card__role">{card.role}</p>
                  <h3>{card.name}</h3>
                  <blockquote>“{card.text}”</blockquote>
                </div>
              </article>
            );
          })}
        </div>
        <div className="recommendations-controls">
          <button
            type="button"
            onClick={() => onChange((index - 1 + recommendations.length) % recommendations.length)}
            aria-label="Recomendação anterior"
          >
            ←
          </button>
          <span>{String(index + 1).padStart(2, "0")} / {String(recommendations.length).padStart(2, "0")}</span>
          <button
            type="button"
            onClick={() => onChange((index + 1) % recommendations.length)}
            aria-label="Próxima recomendação"
          >
            →
          </button>
        </div>
      </section>
    </div>
  );
}

export function App(): ReactNode {
  const [profileId, setProfileId] = useState<ProfileId>("corporate");
  const [dinosaurIndex, setDinosaurIndex] = useState(0);
  const [theme, setTheme] = useState<"light" | "dark">(() =>
    window.localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light",
  );
  const [modalItem, setModalItem] = useState<PortfolioItem | null>(null);
  const [recommendationIndex, setRecommendationIndex] = useState<number | null>(null);
  const resumeRef = useRef<HTMLElement | null>(null);
  const profile = portfolioProfiles[profileId];
  const projectsItem = profile.items.find((item) => item.id === "projects");
  const projects = projectsItem?.blocks.filter((block) => block.type === "project") ?? [];
  const aboutItem = profile.items.find((item) => item.id === "about");
  const aboutParagraph = aboutItem?.blocks.find(
    (block): block is Extract<ContentBlock, { type: "paragraph" }> => block.type === "paragraph",
  );
  const currentRole = resumeData.experience[0];
  const currentDinosaur = dinosaurs[dinosaurIndex];
  const skills = [...new Set(
    resumeData.experience.slice(0, 2).flatMap((experience) =>
      Object.values(experience.skills).flat(),
    ),
  )];

  const handleResumeClick = (): void => {
    if (resumeRef.current) void openResumePdf(resumeRef.current);
  };

  useEffect(() => {
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    window.openPortfolioModal = (itemId: string) =>
      itemId === "recommendations"
        ? setRecommendationIndex(0)
        : setModalItem(profile.items.find((item) => item.id === itemId) ?? null);
    return () => {
      window.openPortfolioModal = undefined;
    };
  }, [profile]);

  return (
    <div className={`portfolio-page portfolio-page--${profileId} portfolio-page--${theme}`} id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Sabrina Poderis, início">
          <span className="brand-mark" aria-hidden="true">✳</span>
          <span>sabrina poderis<span className="brand-period">.</span></span>
        </a>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#sobre">sobre</a>
          <a href="#trabalho">{profileId === "personal" ? "criações" : "trabalho"}</a>
          <a href="#trajetoria">{profileId === "personal" ? "universo" : "trajetória"}</a>
          {profileId === "corporate" && <a href="#curriculo">currículo</a>}
          <a href="#contato">contato</a>
        </nav>
        <div className="profile-switch" role="group" aria-label="Escolher versão do portfólio">
          <button
            type="button"
            className={profileId === "corporate" ? "is-active" : ""}
            aria-pressed={profileId === "corporate"}
            onClick={() => setProfileId("corporate")}
          >
            profissional
          </button>
          <button
            type="button"
            className={profileId === "personal" ? "is-active" : ""}
            aria-pressed={profileId === "personal"}
            onClick={() => setProfileId("personal")}
          >
            pessoal
          </button>
        </div>
        <button
          className="theme-toggle"
          type="button"
          aria-label={`Ativar tema ${theme === "dark" ? "claro" : "escuro"}`}
          aria-pressed={theme === "dark"}
          onClick={() => setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark")}
        >
          <span aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
          <span>{theme === "dark" ? "claro" : "escuro"}</span>
        </button>
      </header>

      <main>
        <section className="hero section-wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">{profileId === "personal" ? "observadora & colecionadora de ideias" : "desenvolvedora full stack · curiosa por natureza"}</p>
            <h1 id="hero-title">
              Sabrina Poderis<span className="hero-period">.</span>
              <span className="hero-subtitle">
                {profileId === "personal"
                  ? <>Gamer de carteirinha.<br />Fã de dinossauros.</>
                  : <>Desenvolvedora Full Stack</>}
              </span>
            </h1>
            <p className="hero-description">
              {profileId === "personal"
                ? "Entre jogos, arte e pequenas obsessões, coleciono referências e transformo curiosidade em criação."
                : `${resumeData.summary[0]} ${resumeData.summary[2]}`}
            </p>
            <a className="button button-primary" href="#trabalho">
              {profileId === "personal" ? "Explore meu universo" : "Explore meu trabalho"}
              <span aria-hidden="true">↓</span>
            </a>
            <p className="hero-meta">
              <span>Santo André, BR</span>
              <span>disponível para boas conversas</span>
            </p>
          </div>
          <div className="hero-art">
            <div className="portrait-card">
              <img
                className="art-photo"
                src={`${import.meta.env.BASE_URL}assets/${profileId === "personal" ? "sabrina-personal.png" : "sabrina-professional.png"}`}
                alt={profileId === "personal"
                  ? "Selfie de Sabrina, mulher parda de cabelos loiros e cacheados, sorrindo para a câmera em frente a uma parede de tijolos."
                  : "Sabrina, mulher parda de cabelos loiros e cacheados, trabalhando no computador em frente a plantas."}
              />
              <div className="art-note">
                <span>{profileId === "personal" ? "um mundo inteiro" : "curiosidade em movimento"}</span>
                <strong>{profileId === "personal" ? "cabe em cada detalhe." : "começa com uma boa pergunta."}</strong>
                <small>{profileId === "personal" ? "jogos · arte · ideias" : "produto · tecnologia · pessoas"}</small>
              </div>
            </div>
            {profileId === "personal" ? (
              <img
                className="art-dinosaur"
                src={`${import.meta.env.BASE_URL}assets/dinosaurs/triceratops.png`}
                alt=""
                aria-hidden="true"
              />
            ) : (
              <div className="art-sun" aria-hidden="true">✳</div>
            )}
          </div>
          <div className="hero-index" aria-hidden="true">
            <span>01 — um pouco sobre mim</span>
            <span>deslize para descobrir ↓</span>
          </div>
        </section>

        <section className="about-section" id="sobre" aria-labelledby="about-title">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">01 / {profileId === "personal" ? "meu ponto de vista" : "sobre mim"}</p>
              <span className="section-side-note">
                {profileId === "personal" ? "curiosidade não bate ponto." : "estratégia sem curiosidade não existe."}
              </span>
            </div>
            <div className="about-grid">
              <h2 id="about-title">
                {profileId === "personal"
                  ? <>O mesmo mundo.<br />Um outro ponto de vista.</>
                  : <>Prazer, Poderis.<br />Design e código para conectar pontos.</>}
              </h2>
              <div className="about-copy">
                {profileId === "personal" ? (
                  <p>{aboutParagraph?.text ?? profile.description}</p>
                ) : (
                  <>
                    <p>{resumeData.summary[0]} {resumeData.summary[1]}</p>
                    <p>{resumeData.summary[2]}</p>
                  </>
                )}
                <div className="skill-list" aria-label="Tecnologias e ferramentas">
                  {(profileId === "personal" ? ["Jogos", "Arte pixelada", "Paleoarte", "Narrativas"] : skills.slice(0, 10)).map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
            {profileId === "personal" && (
              <img
                className="about-dinosaur"
                src={`${import.meta.env.BASE_URL}assets/dinosaurs/brachiosaurus.png`}
                alt=""
                aria-hidden="true"
              />
            )}
            {profileId === "corporate" && (
              <button className="text-link" type="button" onClick={() => setRecommendationIndex(0)}>
                Ler recomendações de quem trabalhou comigo <span aria-hidden="true">↗</span>
              </button>
            )}
          </div>
        </section>

        <section className="work-section" id="trabalho" aria-labelledby="work-title">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">02 / {profileId === "personal" ? "meu universo" : "projetos selecionados"}</p>
              <span className="section-side-note">{profileId === "personal" ? "em constante atualização" : "ideias que viraram experiências"}</span>
            </div>
            <div className="work-heading">
              <div>
                <h2 id="work-title">{profileId === "personal" ? "Tudo que me atravessa." : "Menos óbvio. Mais impacto."}</h2>
                <p>{profileId === "personal" ? "Um inventário afetivo, aberto a novas descobertas." : "Projetos e experimentos feitos com curiosidade e propósito."}</p>
              </div>
              <span className="project-count">{String(projects.length).padStart(2, "0")} / projetos</span>
            </div>
            <div className="project-grid">
              {projects.map((block, index) => {
                if (block.type !== "project") return null;
                const isStaticProject = block.title === "Salinha interativa";
                const content = (
                  <>
                    <span className="project-number">{block.number} / {block.meta}</span>
                    {profileId === "personal" && (
                      <img
                        className="project-dinosaur"
                        src={`${import.meta.env.BASE_URL}assets/dinosaurs/${index % 2 === 0 ? "styracosaurus" : "stegosaurus"}.png`}
                        alt=""
                        aria-hidden="true"
                      />
                    )}
                    <span className="project-title">{block.title}</span>
                    <span className="project-description">
                      {profileId === "personal"
                        ? index === 0 ? "Um cantinho feito à mão: ideias, código e brincadeira." : "Um futuro espaço para rascunhos, referências e experimentos."
                        : index === 0 ? "Um tutorial reverso sobre más práticas de programação." : "Uma experiência interativa construída com carinho."}
                    </span>
                    {!isStaticProject && <span className="project-arrow" aria-hidden="true">↗</span>}
                  </>
                );
                const external = block.url?.startsWith("http");
                return block.url ? (
                  <a
                    className={`project-card project-card--${index % 4}`}
                    href={block.url}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    key={block.number}
                  >
                    {content}
                  </a>
                ) : isStaticProject ? (
                  <article
                    className={`project-card project-card--${index % 4} project-card--static`}
                    key={block.number}
                  >
                    {content}
                  </article>
                ) : (
                  <button
                    className={`project-card project-card--${index % 4}`}
                    type="button"
                    key={block.number}
                    onClick={() => setModalItem(projectsItem ?? null)}
                  >
                    {content}
                  </button>
                );
              })}
            </div>
            <p className="work-footnote">
              {profileId === "personal"
                ? "pequenas ideias, grandes mundos."
                : "mais projetos e detalhes disponíveis no currículo."}
            </p>
          </div>
        </section>

        <section className="journey-section" id="trajetoria" aria-labelledby="journey-title">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">{profileId === "personal" ? "03 / coisas que me movem" : "03 / experiência & repertório"}</p>
              <span className="section-side-note">{profileId === "personal" ? "um pouco de tudo, sem pressa." : "construindo para pessoas."}</span>
            </div>
            <h2 id="journey-title">{profileId === "personal" ? "Pequenas obsessões." : "O que construí até aqui."}</h2>
            {profileId === "personal" ? (
              <section className="dinosaur-carousel" role="group" aria-roledescription="carrossel" aria-label="Coleção de criaturas pré-históricas">
                <article
                  className="dinosaur-slide"
                  key={currentDinosaur.image}
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <div className="dinosaur-slide__art">
                    <img
                      src={`${import.meta.env.BASE_URL}assets/dinosaurs/${currentDinosaur.image}`}
                      alt={currentDinosaur.name}
                    />
                  </div>
                  <div className="dinosaur-slide__details">
                    <p className="eyebrow">coleção pré-histórica</p>
                    <h3>{currentDinosaur.name}</h3>
                    <div className="dinosaur-slide__labels">
                      <span className="diet-tag">
                        {currentDinosaur.diet}
                      </span>
                      <span className="dinosaur-group">{currentDinosaur.group}</span>
                    </div>
                    <aside className="dinosaur-callout">
                      <p>{currentDinosaur.description}</p>
                    </aside>
                    <footer className="dinosaur-slide__credit">
                      Arte por{" "}
                      <a href={dinosaurArtistUrl} target="_blank" rel="noreferrer">
                        {dinosaurArtist} / Flaticon
                      </a>
                    </footer>
                  </div>
                </article>
                <div className="dinosaur-carousel__controls">
                  <button
                    type="button"
                    onClick={() => setDinosaurIndex((index) => (index - 1 + dinosaurs.length) % dinosaurs.length)}
                    aria-label="Criatura anterior"
                  >
                    ←
                  </button>
                  <span aria-live="polite">
                    {String(dinosaurIndex + 1).padStart(2, "0")} / {String(dinosaurs.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDinosaurIndex((index) => (index + 1) % dinosaurs.length)}
                    aria-label="Próxima criatura"
                  >
                    →
                  </button>
                </div>
              </section>
            ) : (
              <div className="experience-list">
                <ol className="experience-timeline" aria-label="Linha do tempo profissional">
                  {resumeData.experience.map((experience) => (
                    <li className="experience-item" key={`${experience.company}-${experience.role}`}>
                      <span className="experience-date">{formatPeriod(experience.period)}</span>
                      <div>
                        <h3>{experience.role}</h3>
                        <p>{experience.company}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="education-note">
                  <span>formação</span>
                  <p>{resumeData.education.course} <small>— {resumeData.education.institution}</small></p>
                </div>
              </div>
            )}
            {profileId === "corporate" && (
              <blockquote className="closing-quote">
                “{currentRole.summary}”
                <cite>{currentRole.company} · {currentRole.role}</cite>
              </blockquote>
            )}
          </div>
        </section>

        {profileId === "corporate" && (
          <section className="resume-cta-section" id="curriculo" aria-labelledby="resume-cta-title">
            <div className="section-wrap resume-cta-wrap">
              <div className="resume-cta-copy">
                <p className="eyebrow">04 / currículo</p>
                <h2 id="resume-cta-title">Minha trajetória profissional, em detalhes.</h2>
                <p>Experiências, projetos, habilidades e formação reunidos em um só lugar.</p>
              </div>
              <button className="button button-primary resume-cta-button" type="button" onClick={handleResumeClick}>
                Baixar currículo em PDF<span aria-hidden="true">↓</span>
              </button>
            </div>
          </section>
        )}

        <section className="contact-section" id="contato" aria-labelledby="contact-title">
          <div className="section-wrap contact-wrap">
            <p className="eyebrow">{profileId === "personal" ? "04 / vamos conversar?" : "05 / vamos conversar?"}</p>
            <h2 id="contact-title">
              {profileId === "personal"
                ? <>Tem uma boa<br />recomendação?</>
                : <>Boas ideias começam<br />com um “olá”.</>}
            </h2>
            <div className="contact-main">
              <a className="contact-email" href={`mailto:${resumeData.contact.email}`}>
                {resumeData.contact.email}<span aria-hidden="true">↗</span>
              </a>
              <p>{profileId === "personal" ? "aceito músicas, livros e boas histórias." : "disponível para novas conversas."}</p>
            </div>
            <nav className="social-links" aria-label="Redes sociais">
              <a href={resumeData.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href={resumeData.contact.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              {profileId === "personal" && (
                <a href="https://www.instagram.com/sabrina.poderis" target="_blank" rel="noreferrer">Instagram ↗</a>
              )}
            </nav>
            <footer className="site-footer">
              <span>© {new Date().getFullYear()} Sabrina Poderis · feito com intenção</span>
              {profileId === "personal" && (
                <a
                  className="footer-credit"
                  href="https://www.flaticon.com/authors/magnific"
                  target="_blank"
                  rel="noreferrer"
                >
                  ícones: Magnific / Flaticon
                </a>
              )}
              <a href="#top">de volta ao início ↑</a>
            </footer>
          </div>
        </section>
      </main>

      <div className="resume-render-source" aria-hidden="true">
        <ResumePage data={resumeData} pageRef={(element) => { resumeRef.current = element; }} />
      </div>
      <PortfolioModal item={modalItem} onClose={() => setModalItem(null)} onResumeClick={handleResumeClick} />
      {recommendationIndex !== null && (
        <RecommendationsModal
          index={recommendationIndex}
          onChange={setRecommendationIndex}
          onClose={() => setRecommendationIndex(null)}
        />
      )}
    </div>
  );
}
