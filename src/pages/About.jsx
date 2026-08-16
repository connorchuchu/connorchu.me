import { Link } from "react-router-dom"
import {
  about,
  background,
  coursework,
  education,
  experience,
  uclaExperience,
  misc,
  socials,
} from "../data.js"
import { Eyebrow, TimelineEntry, UclaEntry } from "../components.jsx"

export default function About() {
  return (
    <>
      <Link to="/" className="back-link">
        ← back
      </Link>

      <section className="page-intro">
        <h1 className="page-title">{about.title} 👋</h1>
        {about.paragraphs.map((p, i) => (
          <p key={i} className="page-lead">
            {p}
          </p>
        ))}
      </section>

      {background.length > 0 && (
        <section className="section">
          <Eyebrow>background 👤</Eyebrow>
          <div className="bg-grid">
            {background.map((group) => (
              <div key={group.category}>
                <div className="bg-label">{group.category}</div>
                <ul className="bg-list">
                  {group.items.map((item, i) => (
                    <li key={i} className="bg-item">
                      <span className="diamond" />
                      {item.link ? (
                        <a className="bg-item-text" href={item.link} target="_blank" rel="noreferrer">
                          {item.text}
                        </a>
                      ) : (
                        <span className="bg-item-text">{item.text}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {coursework.length > 0 && (
        <section className="section">
          <Eyebrow>relevant coursework 📚</Eyebrow>
          <div className="coursework-stack">
            {coursework
              .filter((group) => group.items.length > 0)
              .map((group) => (
                <div key={group.category}>
                  <div className="bg-label">{group.category}</div>
                  <ul className="bg-list">
                    {group.items.map((item, i) => (
                      <li key={i} className="bg-item">
                        <span className="diamond" />
                        <span className="bg-item-text">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </section>
      )}

      {education.length > 0 && (
        <section className="section">
          <Eyebrow>education 🎓</Eyebrow>
          {education.map((ed, i) => (
            <div className="entry" key={i}>
              <div className="entry-top">
                <span className="entry-company">
                  {ed.school} {ed.emoji}
                </span>
                <span className="year-chip">{ed.years}</span>
              </div>
              {ed.degree && <div className="entry-role">{ed.degree}</div>}
              {ed.minor && <div className="entry-role">{ed.minor}</div>}
              {ed.location && <div className="entry-role">{ed.location}</div>}
              {ed.grade && (
                <p className="entry-desc">
                  <span className="edu-label">Grade:</span> {ed.grade}
                </p>
              )}
              {ed.activities && (
                <p className="entry-desc">
                  <span className="edu-label">Activities:</span> {ed.activities}
                </p>
              )}
              {ed.awards && (
                <p className="entry-desc">
                  <span className="edu-label">Awards:</span> {ed.awards}
                </p>
              )}
              {ed.detail && <p className="entry-desc">{ed.detail}</p>}
              {ed.school.includes("UCLA") && (
                <a href="#ucla-experience" className="outline-btn">
                  My UCLA Experience!
                </a>
              )}
            </div>
          ))}
        </section>
      )}

      {experience.length > 0 && (
        <section className="section">
          <Eyebrow>experience 💼</Eyebrow>
          {experience.map((entry, i) => (
            <TimelineEntry entry={entry} key={i} />
          ))}
        </section>
      )}

      {uclaExperience.length > 0 && (
        <section className="section" id="ucla-experience">
          <Eyebrow>my ucla experience! 🏫</Eyebrow>
          {uclaExperience.map((entry, i) => (
            <UclaEntry entry={entry} key={i} />
          ))}
        </section>
      )}

      {misc.length > 0 && (
        <section className="section">
          <Eyebrow>misc ✨</Eyebrow>
          <ul className="plain-list">
            {misc.map((m, i) => (
              <li key={i} className="plain-item">
                <span className="diamond" />
                {m}
              </li>
            ))}
          </ul>
        </section>
      )}

      {socials.length > 0 && (
        <section className="section">
          <Eyebrow>contact ✉️</Eyebrow>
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
    </>
  )
}
