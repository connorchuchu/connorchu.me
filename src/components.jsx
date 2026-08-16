import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { site, hero, footer } from "./data.js"

export function Eyebrow({ children }) {
  return (
    <div className="eyebrow-row">
      <span className="eyebrow-mark">+</span>
      <span className="eyebrow">{children}</span>
      <span className="eyebrow-line" />
    </div>
  )
}

export function Corners() {
  return (
    <>
      <span className="corner corner-tl" />
      <span className="corner corner-tr" />
      <span className="corner corner-bl" />
      <span className="corner corner-br" />
    </>
  )
}

export function Avatar() {
  return (
    <div className="avatar-wrap">
      {hero.photo?.src ? (
        <img src={hero.photo.src} alt={hero.name} className="avatar-photo" />
      ) : (
        <div className="avatar">{hero.initials}</div>
      )}
      <Corners />
    </div>
  )
}

export function SiteHeader() {
  const { pathname } = useLocation()

  return (
    <header className="site-header">
      <Link to="/" className="header-name">
        {site.name}
      </Link>
      <nav>
        {site.nav.map((item) =>
          item.internal ? (
            <Link
              key={item.label}
              to={item.href}
              className={pathname === item.href ? "nav-active" : undefined}
            >
              {item.label}
            </Link>
          ) : (
            <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
              {item.label}
            </a>
          ),
        )}
      </nav>
    </header>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>{footer.text}</p>
      {footer.sourceLink && (
        <a href={footer.sourceLink} target="_blank" rel="noreferrer">
          {footer.sourceLink}
        </a>
      )}
    </footer>
  )
}

export function TimelineEntry({ entry }) {
  return (
    <div className="entry">
      <div className="entry-top">
        <span className="entry-company">
          {entry.company} {entry.emoji}
        </span>
        <span className="year-chip">{entry.years}</span>
      </div>
      {(entry.role || entry.location) && (
        <div className="entry-role">
          {[entry.role, entry.location].filter(Boolean).join(" · ")}
        </div>
      )}
      {entry.description && <p className="entry-desc">{entry.description}</p>}
      {entry.extra?.length > 0 && (
        <ul className="ucla-bullets">
          {entry.extra.map((bullet, i) => (
            <li key={i}>
              <span className="diamond" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {entry.photos?.length > 0 && (
        <details className="more">
          <summary>click to see more...</summary>
          <div className="more-content">
            <div className="photo-grid">
              {entry.photos.map((photo, i) => (
                <figure key={i}>
                  <img src={photo.src} alt={photo.caption || ""} />
                  {photo.caption && <figcaption>{photo.caption}</figcaption>}
                </figure>
              ))}
            </div>
          </div>
        </details>
      )}

      <WidePhoto photo={entry.photo} key={entry.photo?.src} />
    </div>
  )
}

export function ProjectCard({ project, compact = false }) {
  const Wrapper = project.link ? "a" : "div"
  const description =
    compact && project.shortDescription ? project.shortDescription : project.description

  return (
    <Wrapper
      className="project-card"
      {...(project.link
        ? { href: project.link, target: "_blank", rel: "noreferrer" }
        : {})}
    >
      <div className="project-name">{project.name}</div>
      {project.company && <div className="project-company">{project.company}</div>}
      <p className="project-desc">{description}</p>
      <div className="tag-row">
        {project.tags.map((t) => (
          <span key={t} className="tag">
            <span className="diamond" />
            {t}
          </span>
        ))}
      </div>
    </Wrapper>
  )
}

export function WidePhoto({ photo }) {
  const [failed, setFailed] = useState(false)

  if (!photo) return null

  const showImg = photo.src && !failed

  return (
    <figure className="wide-photo">
      {showImg ? (
        <img
          src={photo.src}
          alt={photo.caption || ""}
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="wide-photo-placeholder">
          <span>{photo.placeholder || "add a photo in public/"}</span>
        </div>
      )}
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  )
}

export function UclaEntry({ entry }) {
  return (
    <div className="entry ucla-entry">
      <div className="entry-top">
        <span className="entry-company">
          {entry.name} {entry.emoji}
        </span>
      </div>

      {entry.roles.map((role, i) => (
        <div className="ucla-role" key={i}>
          <div className="ucla-role-top">
            <span className="entry-role">{role.title}</span>
            <span className="year-chip">{role.years}</span>
          </div>
          <div className="entry-role">{role.location}</div>
          {role.bullets?.length > 0 && (
            <ul className="ucla-bullets">
              {role.bullets.map((bullet, j) => (
                <li key={j}>
                  <span className="diamond" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}

      <WidePhoto photo={entry.photo} />
    </div>
  )
}
