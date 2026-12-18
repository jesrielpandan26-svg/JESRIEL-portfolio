import { useState } from 'react'
import { projects } from '../data.js'
import useInView from '../useInView.js'

const TABS = [
  { id: 'web', label: 'Web Projects' },
  { id: 'console', label: 'Console Projects' },
]

// Moves the spotlight glow to wherever the cursor is on a card
function trackSpotlight(e) {
  const card = e.currentTarget
  const rect = card.getBoundingClientRect()
  card.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  card.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

function Preview({ project }) {
  if (project.image) {
    return (
      <div className="project-preview">
        <img
          src={`${import.meta.env.BASE_URL}${project.image}`}
          alt={`${project.title} preview`}
          width="1200"
          height="630"
          loading="lazy"
          decoding="async"
        />
      </div>
    )
  }

  // No screenshot yet: show the app's main parts as a mini dashboard
  if (project.modules) {
    return (
      <div className="project-preview project-preview--modules" aria-hidden="true">
        <div className="mini-sidebar">
          <span className="mini-logo">
            <i className={project.icon} />
          </span>
          {project.modules.map((m, i) => (
            <span key={m} className={`mini-nav ${i === 0 ? 'is-active' : ''}`}>{m}</span>
          ))}
        </div>
        <div className="mini-main">
          <div className="mini-tiles">
            {project.modules.map((m) => (
              <div key={m} className="mini-tile">
                <span>{m}</span>
                <b />
              </div>
            ))}
          </div>
          <div className="mini-rows">
            <i /><i /><i />
          </div>
        </div>
      </div>
    )
  }

  return null
}

function ProjectCard({ project, index }) {
  return (
    <article
      className={`project-card ${project.featured ? 'project-card--featured' : ''}`}
      style={{ '--i': index }}
      onPointerMove={trackSpotlight}
    >
      <div className="project-bar">
        <div className="terminal-dots" aria-hidden="true">
          <span /><span /><span />
        </div>
        <code className="project-path">~/projects/{project.slug}</code>
        {project.tag && <span className="project-tag">{project.tag}</span>}
      </div>

      <div className="project-body">
        <div className="project-info">
          <div className="project-heading">
            <span className="project-icon" aria-hidden="true">
              <i className={project.icon} />
            </span>
            <h3>{project.title}</h3>
          </div>

          <p className="project-desc">{project.desc}</p>

          {project.featured && project.highlights && (
            <ul className="project-highlights">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          )}

          {project.command && (
            <pre className="project-command">
              <span aria-hidden="true">$ </span>{project.command}
            </pre>
          )}

          {project.tech?.length > 0 && (
            <ul className="project-tech" aria-label="Built with">
              {project.tech.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}

          <div className="project-actions">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-btn project-btn--primary">
                Live demo <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-btn">
                <i className="fab fa-github" aria-hidden="true" /> Source code
                <span className="sr-only"> for {project.title} on GitHub</span>
              </a>
            )}
          </div>
        </div>

        {project.featured && <Preview project={project} />}
      </div>
    </article>
  )
}

export default function Projects() {
  const [category, setCategory] = useState('web')
  const [gridRef, seen] = useInView(0.1)

  const filtered = projects.filter((p) => p.type === category)
  const tabIndex = TABS.findIndex((t) => t.id === category)

  return (
    <section id="projects" className="projects-section">
      <div className="projects-header">
        <span className="section-eyebrow">Selected work</span>
        <h2 className="section-title">
          Things I've <span className="text-accent">built</span>
        </h2>
        <p className="section-intro">
          From database-driven web systems to console games — each one taught me something new.
        </p>

        <div className="project-tabs" role="tablist" aria-label="Project type" style={{ '--tab': tabIndex }}>
          <span className="project-tabs-pill" aria-hidden="true" />
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={category === tab.id}
              className={category === tab.id ? 'selected' : ''}
              onClick={() => setCategory(tab.id)}
            >
              {tab.label}
              <span className="project-tabs-count">
                {projects.filter((p) => p.type === tab.id).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div
        ref={gridRef}
        className={`project-grid ${seen ? 'is-visible' : ''}`}
        role="tabpanel"
      >
        {filtered.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="project-empty">More projects will be added here soon.</p>
      )}
    </section>
  )
}
