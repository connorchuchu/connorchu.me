import { Link } from "react-router-dom"
import { hero, status, projects, socials } from "../data.js"
import { Avatar, ProjectCard, Eyebrow } from "../components.jsx"

export default function Home() {
  return (
    <div className="home-page">
      <section className="hero">
        <Avatar />
        <div>
          <div className="hero-greeting">{hero.greeting}</div>
          <h1 className="hero-name">i'm {hero.name}</h1>
          {hero.welcome && <p className="hero-welcome">{hero.welcome}</p>}
          <p className="hero-tagline">{hero.tagline}</p>
          <div className="hero-links">
            {hero.links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                {l.label} ↗
              </a>
            ))}
          </div>
        </div>
      </section>

      {status.length > 0 && (
        <section className="status-card">
          {status.map((s) => (
            <div className="status-row" key={s.label}>
              <span className="status-label">{s.label}</span>
              <span className="status-text">{s.text}</span>
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section className="section section-compact">
          <Eyebrow>featured projects</Eyebrow>
          <div className="project-grid">
            {projects.map((p) => (
              <ProjectCard key={p.name} project={p} compact />
            ))}
          </div>
          <Link to="/projects" className="see-more-link">
            see all projects →
          </Link>
        </section>
      )}

      {socials.length > 0 && (
        <section className="section section-compact">
          <Eyebrow>contact</Eyebrow>
          <p className="contact-row">
            {socials.map((s, i) => (
              <span key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.href.replace(/^mailto:|^https?:\/\//, "")}
                </a>
                {i < socials.length - 1 && <span className="contact-sep">·</span>}
              </span>
            ))}
          </p>
        </section>
      )}
    </div>
  )
}
