import { awards, education, experience, mailto, profile, skills, spoken } from '../data/profile'
import { KEY_COLORS } from '../keyboard/keys'
import { Icon } from './Icon'
import { Keycap } from './Keycap'

export function About() {
  return (
    <div className="about">
      <section className="about-intro">
        <p>
          I’m a software and AI engineer doing my MEng in Computer Science at Cornell Tech. I build AI agents and the
          evals that keep them honest: most recently a forward-deployed agent for Michelin that books tire inspections,
          and research on what agents should remember through context compaction. Before Cornell I studied Statistics
          and Computer Science at McGill, did reinforcement-learning research, and shipped software at Deloitte and
          IOMETE (YC W22). I also helped launch 49 Agents IDE to 600+ GitHub stars and won the Reactor × Google World
          Models Hackathon with History Guesser.
        </p>
        <div className="contact-row">
          <Keycap href={mailto} {...KEY_COLORS.hire}>
            <Icon name="mail" size={16} /> Email me
          </Keycap>
          <Keycap href={profile.linkedin} target="_blank" rel="noopener noreferrer" {...KEY_COLORS.linkedin}>
            <span className="in-mark">in</span> LinkedIn
          </Keycap>
          <Keycap href={profile.github} target="_blank" rel="noopener noreferrer" {...KEY_COLORS.github}>
            <Icon name="github" size={16} /> GitHub
          </Keycap>
          <Keycap href={profile.resume} target="_blank" rel="noopener noreferrer" {...KEY_COLORS.resume}>
            <Icon name="doc" size={16} /> Resume
          </Keycap>
        </div>
      </section>

      <section aria-labelledby="xp">
        <h3 id="xp" className="section-title">
          Experience
        </h3>
        <ol className="timeline">
          {experience.map((r) => (
            <li key={r.org + r.when}>
              <div className="when">{r.when}</div>
              <div>
                <div className="role">
                  <strong>{r.org}</strong>
                  <span>{r.role}</span>
                </div>
                <ul className="bullets">
                  {r.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="edu">
        <h3 id="edu" className="section-title">
          Education
        </h3>
        <ol className="timeline edu">
          {education.map((e) => (
            <li key={e.school}>
              <div className="when">{e.when}</div>
              <div className="role">
                <strong>{e.school}</strong>
                <span>{e.degree}</span>
                {e.detail && <span className="role-detail">{e.detail}</span>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="awards">
        <h3 id="awards" className="section-title">
          Awards
        </h3>
        <ol className="timeline edu">
          {awards.map((a) => (
            <li key={a.event}>
              <div className="when">{a.when}</div>
              <div className="role">
                <strong>{a.title}</strong>
                <span>{a.event}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="skills">
        <h3 id="skills" className="section-title">
          Skills
        </h3>
        {Object.entries(skills).map(([group, list]) => (
          <div className="skill-group" key={group}>
            <span className="skill-label">{group}</span>
            <ul className="tags">
              {list.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
        <div className="skill-group">
          <span className="skill-label">Speaks</span>
          <ul className="tags">
            {spoken.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
