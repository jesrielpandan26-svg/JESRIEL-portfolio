import { skills } from '../data.js'

const categories = ['Front End', 'Back End', 'Database', 'Languages', 'Tools']

// Two rows that scroll in opposite directions
const rowA = skills.filter((s) => ['Front End', 'Back End', 'Database'].includes(s.category))
const rowB = skills.filter((s) => ['Languages', 'Tools'].includes(s.category))

function LogoChip({ skill }) {
  return (
    <li className="logo-chip" title={skill.desc}>
      <img
        src={skill.icon}
        alt=""
        width="24"
        height="24"
        loading="lazy"
        className={skill.invert ? 'stack-icon-invert' : ''}
      />
      <span>{skill.name}</span>
      {skill.status && <small>{skill.status}</small>}
    </li>
  )
}

function Marquee({ items, reverse = false }) {
  // The list is rendered twice so the loop is seamless; the copy is hidden from screen readers
  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`}>
      <div className="marquee-track">
        <ul className="marquee-list">
          {items.map((s) => <LogoChip key={s.name} skill={s} />)}
        </ul>
        <ul className="marquee-list" aria-hidden="true">
          {items.map((s) => <LogoChip key={s.name} skill={s} />)}
        </ul>
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="tech-stack" className="stack-section">
      <div className="stack-header">
        <span className="section-eyebrow">Tech stack</span>
        <h2 className="section-title">
          Tools I <span className="text-accent">build with</span>
        </h2>
        <p className="section-intro">
          Technologies I use, explore, and keep learning while building console and web projects.
        </p>
      </div>

      <div className="marquee-group">
        <Marquee items={rowA} />
        <Marquee items={rowB} reverse />
      </div>

      {/* Static index: readable list of everything, grouped */}
      <dl className="stack-index">
        {categories.map((category) => {
          const list = skills.filter((s) => s.category === category)
          if (list.length === 0) return null
          return (
            <div key={category} className="stack-index-row">
              <dt>{category}</dt>
              <dd>
                {list.map((s) => (
                  <span key={s.name} className={s.status ? 'is-learning' : ''} title={s.desc}>
                    {s.name}
                  </span>
                ))}
              </dd>
            </div>
          )
        })}
      </dl>
    </section>
  )
}
