import { Link } from "react-router-dom"
import { projects, projectsIntro } from "../data.js"
import { Eyebrow, ProjectCard } from "../components.jsx"

export default function Projects() {
  return (
    <>
      <Link to="/" className="back-link">
        ← back
      </Link>

      <section className="page-intro">
        <h1 className="page-title">projects</h1>
        {projectsIntro && <p className="page-lead">{projectsIntro}</p>}
      </section>

      {projects.length > 0 && (
        <section className="section">
          <Eyebrow>featured projects</Eyebrow>
          <div className="project-grid project-grid-full">
            {projects.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
