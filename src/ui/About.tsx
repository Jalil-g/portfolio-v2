import { awards, education, experience, mailto, profile, skills, spoken } from '../data/profile'
import { Button } from './Button'
import { Icon } from './Icon'

export function About() {
  return (
    <div className="about">
      <section className="about-intro">
        <p>
          I’m Jalil, a software and AI engineer doing my MEng in Computer Science at Cornell Tech. Most recently I
          built a forward-deployed agent for Michelin that books tire inspections, and I’m researching what agents
          should remember through context compaction.
        </p>
        <p>
          Before Cornell I studied Statistics and Computer Science at McGill, did reinforcement-learning research, and
          shipped software at Deloitte and IOMETE (YC W22). I also helped launch 49 Agents IDE to 600+ GitHub stars and
          won the Reactor × Google World Models Hackathon with History Guesser.
        </p>
        <div className="contact-row">
          <Button href={mailto} tint="hire">
            <Icon name="mail" size={16} /> Email me
          </Button>
          <Button href={profile.linkedin} target="_blank" rel="noopener noreferrer" tint="linkedin">
            <span className="in-mark">in</span> LinkedIn
          </Button>
          <Button href={profile.github} target="_blank" rel="noopener noreferrer">
            <Icon name="github" size={16} /> GitHub
          </Button>
          <Button href={profile.resume} target="_blank" rel="noopener noreferrer" tint="resume">
            <Icon name="doc" size={16} /> Resume
          </Button>
        </div>
      </section>

      <section className="cv" aria-labelledby="xp">
        <h3 id="xp">Experience</h3>
        <ol>
          {experience.map((r) => (
            <li className="cv-row" key={r.org + r.when}>
              <p className="cv-when">{r.when}</p>
              <div className="cv-what">
                <h4>{r.org}</h4>
                <p>{r.role}</p>
              </div>
              <ul className="cv-points">
                {r.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="cv" aria-labelledby="edu">
        <h3 id="edu">Education</h3>
        <ol>
          {education.map((e) => (
            <li className="cv-row" key={e.school}>
              <p className="cv-when">{e.when}</p>
              <div className="cv-what">
                <h4>{e.school}</h4>
                <p>{e.degree}</p>
              </div>
              {e.detail && <p className="cv-more">{e.detail}</p>}
            </li>
          ))}
        </ol>
      </section>

      <section className="cv is-tight" aria-labelledby="awards">
        <h3 id="awards">Awards</h3>
        <ol>
          {awards.map((a) => (
            <li className="cv-row" key={a.event}>
              <p className="cv-when">{a.when}</p>
              <h4 className="cv-what">{a.title}</h4>
              <p className="cv-more">{a.event}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="cv is-tight" aria-labelledby="skills">
        <h3 id="skills">Skills</h3>
        <dl>
          {Object.entries({ ...skills, Speaks: spoken }).map(([group, list]) => (
            <div className="cv-row is-pair" key={group}>
              <dt className="cv-when">{group}</dt>
              <dd className="cv-more">{list.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  )
}
