import type { CSSProperties, ReactNode } from 'react'
import { profile, projects, type Project } from '../data/profile'
import { KEY_COLORS } from '../keyboard/keys'
import { Button } from './Button'
import { ContextDrawing, ImmuneDrawing, MatchDrawing } from './Drawings'
import { Icon } from './Icon'

const DRAWINGS: Record<NonNullable<Project['drawing']>, ReactNode> = {
  context: <ContextDrawing />,
  immune: <ImmuneDrawing />,
  match: <MatchDrawing />,
}

export function Projects() {
  return (
    <>
      <p className="lede projects-lede">Machine-learning systems, agent tooling and full-stack apps, newest first</p>
      <ol className="projects">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} p={p} large={i === 0 || (i === projects.length - 1 && i % 2 === 1)} />
        ))}
      </ol>
      <div className="projects-more">
        <Button href={profile.github} target="_blank" rel="noopener noreferrer">
          <Icon name="github" size={17} />
          More on GitHub
          <Icon name="arrow" size={14} />
        </Button>
      </div>
    </>
  )
}

/** The first card is large and the rest are two per row; one left over at the end is large too, so no gap is left. */
function ProjectCard({ p, large }: { p: Project; large: boolean }) {
  return (
    <li className={large ? 'project is-large' : 'project'}>
      <div className={p.drawing ? 'project-media is-drawing' : 'project-media'}>
        {p.drawing ? (
          DRAWINGS[p.drawing]
        ) : p.image ? (
          <img
            src={p.image}
            alt={p.imageAlt ?? `Screenshot of ${p.title}`}
            width={p.imageSize?.width}
            height={p.imageSize?.height}
            loading="lazy"
            decoding="async"
            style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
          />
        ) : (
          <Cover title={p.title} />
        )}
      </div>
      <div className="project-body">
        <div className="project-head">
          <h3>{p.title}</h3>
          <span className="project-year">{p.year}</span>
        </div>
        {p.award && <p className="project-award">{p.award}</p>}
        <p className="project-summary">{p.summary}</p>
        <div className="project-foot">
          <p>
            <span className="sr-only">Built with </span>
            {p.tags.join(', ')}
          </p>
          {p.link ? (
            <Button href={p.link} target="_blank" rel="noopener noreferrer" size="sm">
              <Icon name="github" size={15} />
              View on GitHub
              <Icon name="arrow" size={12} />
            </Button>
          ) : p.nda ? (
            <p className="project-nda">
              <Icon name="lock" size={14} /> Code and data are under NDA
            </p>
          ) : null}
        </div>
      </div>
    </li>
  )
}

/** The first word of the title in keycaps, for a project with neither a screenshot nor a drawing. */
function Cover({ title }: { title: string }) {
  const word = title.split(' ')[0].toUpperCase().slice(0, 6)
  const key = { '--kc': KEY_COLORS.letter.color, '--kc-ink': KEY_COLORS.letter.ink } as CSSProperties
  return (
    <div className="cover" aria-hidden>
      {word.split('').map((ch, i) => (
        <span className="kc kc-lg kc-static" key={i} style={key}>
          <span className="kc-top">{ch}</span>
        </span>
      ))}
    </div>
  )
}
