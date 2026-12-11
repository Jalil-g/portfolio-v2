import type { CSSProperties } from 'react'
import { profile, projects, type Project } from '../data/profile'
import { KEY_COLORS } from '../keyboard/keys'
import { ContextDiagram, ImmuneDiagram } from './Diagrams'
import { Icon } from './Icon'
import { Keycap } from './Keycap'

export function Projects() {
  return (
    <>
      <p className="lede">Machine-learning systems, agent tooling and full-stack apps, newest first.</p>
      <ol className="projects">
        {projects.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
      </ol>
      <div className="sheet-foot">
        <Keycap href={profile.github} target="_blank" rel="noopener noreferrer" {...KEY_COLORS.github}>
          <Icon name="github" size={17} />
          More on GitHub
          <Icon name="arrow" size={14} />
        </Keycap>
      </div>
    </>
  )
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <li className={p.featured ? 'project is-featured' : 'project'}>
      <div className={p.imageFit === 'contain' ? 'project-media is-contain' : 'project-media'}>
        {p.diagram ? (
          <div className="cover cover-diagram" style={{ '--accent': p.accent ?? KEY_COLORS.hire.color } as CSSProperties}>
            {p.diagram === 'immune' ? <ImmuneDiagram /> : <ContextDiagram />}
          </div>
        ) : p.image ? (
          <img
            src={p.image}
            alt={`Screenshot of ${p.title}`}
            width={p.imageSize?.width}
            height={p.imageSize?.height}
            loading="lazy"
            decoding="async"
            style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
          />
        ) : (
          <Cover p={p} />
        )}
      </div>
      <div className="project-body">
        <div className="project-meta">
          <span className="year">{p.year}</span>
          {p.nda && (
            <span className="badge">
              <Icon name="lock" size={11} /> NDA
            </span>
          )}
        </div>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        {p.highlights && (
          <ul className="highlights">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        )}
        <ul className="tags" aria-label="Built with">
          {p.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="project-actions">
          {p.link ? (
            <Keycap href={p.link} target="_blank" rel="noopener noreferrer" size="sm">
              <Icon name="github" size={15} />
              View on GitHub
              <Icon name="arrow" size={12} />
            </Keycap>
          ) : p.nda ? (
            <p className="locked">
              <Icon name="lock" size={14} /> Code and data are under NDA
            </p>
          ) : null}
        </div>
      </div>
    </li>
  )
}

/** Keycap-style cover for projects without a screenshot. */
function Cover({ p }: { p: Project }) {
  const word = p.title.split(' ')[0].toUpperCase().slice(0, 6)
  const key = { '--kc': KEY_COLORS.letter.color, '--kc-ink': KEY_COLORS.letter.ink } as CSSProperties
  return (
    <div className="cover" style={{ '--accent': p.accent ?? KEY_COLORS.hire.color } as CSSProperties} aria-hidden>
      <div className="cover-keys">
        {word.split('').map((ch, i) => (
          <span className="kc kc-lg kc-static" key={i} style={key}>
            <span className="kc-top">{ch}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
