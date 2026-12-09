import { useState } from "react";

const navItems = [
  { label: "Início", href: "#home" },
  { label: "Sobre", href: "#about" },
  { label: "Atuação", href: "#work" },
  { label: "Contato", href: "#contact" },
];

const skills = [
  { number: "01", title: "JavaScript", text: "Linguagem de programação que dá comportamento, interação e lógica aos sites e aplicações web." },
  { number: "02", title: "Servidores Minecraft", text: "Desenvolvimento, configuração e manutenção de experiências multiplayer estáveis e escaláveis." },
  { number: "03", title: "Ecossistema SyncMC", text: "Visão prática de produto, comunidade e operação para entregar soluções consistentes." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="site-shell">
      <header className="site-header">
        <a href="#home" className="brand" aria-label="kirituxx, início">
          <span className="brand-mark">K</span>
          <span className="brand-name">kirituxx<span className="brand-dot">.</span></span>
        </a>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Abrir navegação">
          <span />
          <span />
        </button>
        <nav className={`nav ${menuOpen ? "nav-open" : ""}`} aria-label="Navegação principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
        </nav>
        <a className="header-cta" href="#contact">Disponível para projetos <span>↗</span></a>
      </header>

      <section id="home" className="hero section-pad">
        <div className="hero-grid-lines" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> SyncMC / desenvolvimento</p>
          <h1>Construo experiências<br /><em>digitais</em> que funcionam.</h1>
          <p className="hero-intro">Sou <strong>kirituxx</strong>, desenvolvedor da SyncMC especializado em JavaScript e na criação de servidores Minecraft com visão técnica, cuidado e consistência.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#work">Conheça meu trabalho <span>↓</span></a>
            <a className="text-link" href="#about">Sobre mim <span>↗</span></a>
          </div>
        </div>

        <div className="hero-character" aria-label="Personagem de Minecraft de kirituxx">
          <div className="character-orbit orbit-one" />
          <div className="character-orbit orbit-two" />
          <div className="character-label label-top">player_profile / 001</div>
          <img src="/assets/character.png" alt="Personagem de Minecraft de kirituxx" />
          <div className="character-label label-bottom">syncmc.dev <span>● online</span></div>
        </div>

        <div className="hero-side-note">
          <span className="note-index">01 / 03</span>
          <p>Do código à comunidade,<br />cada detalhe importa.</p>
          <span className="scroll-line" />
          <span className="scroll-copy">role para explorar</span>
        </div>
      </section>

      <section id="about" className="about section-pad">
        <div className="section-heading">
          <p className="eyebrow">/ apresentação</p>
          <h2>Precisão técnica.<br /><em>Visão de produto.</em></h2>
        </div>
        <div className="about-body">
          <p className="lead-copy">Meu trabalho une desenvolvimento web e infraestrutura de jogos para transformar ideias em experiências digitais confiáveis.</p>
          <p className="body-copy">Como desenvolvedor mid-level, atuo com autonomia na construção de soluções, na leitura de problemas e na evolução contínua de projetos. Na SyncMC, desenvolvo e mantenho sistemas que precisam ser rápidos, claros e preparados para uma comunidade ativa.</p>
          <div className="about-meta"><span>Baseado no Brasil</span><span>Foco em produto digital</span></div>
        </div>
      </section>

      <section id="work" className="skills-section section-pad">
        <div className="section-topline"><p className="eyebrow">/ áreas de atuação</p><span>competências selecionadas</span></div>
        <div className="skills-list">
          {skills.map((skill) => (
            <article className="skill-row" key={skill.number}>
              <span className="skill-number">{skill.number}</span>
              <h3>{skill.title}</h3>
              <p>{skill.text}</p>
              <span className="skill-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="statement section-pad">
        <div className="statement-mark">{`{ }`}</div>
        <p className="statement-kicker">JavaScript / mid-level</p>
        <h2>JavaScript é a linguagem que transforma uma interface estática em uma experiência viva.</h2>
        <p className="statement-text">É com ela que sites respondem às ações das pessoas, atualizam informações sem recarregar a página e conectam o front-end aos serviços que sustentam um produto digital.</p>
      </section>

      <section id="contact" className="contact section-pad">
        <div className="contact-inner">
          <p className="eyebrow">/ próximo projeto</p>
          <h2>Tem uma ideia?<br /><em>Vamos construir.</em></h2>
          <p>Estou aberto a conversas sobre desenvolvimento web, servidores Minecraft e projetos para comunidades digitais.</p>
          <a className="primary-button" href="mailto:contato@syncmc.dev">Entrar em contato <span>↗</span></a>
        </div>
        <div className="contact-code" aria-hidden="true"><span>const</span> nextProject = <span>"yours"</span>;<br />nextProject.<span>start</span>();</div>
      </section>

      <footer className="site-footer">
        <a href="#home" className="footer-brand">kirituxx<span>.</span></a>
        <p>Desenvolvedor da SyncMC · JavaScript & Minecraft</p>
        <p>© {new Date().getFullYear()} kirituxx</p>
      </footer>
    </main>
  );
}
