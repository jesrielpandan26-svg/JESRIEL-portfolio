import useInView from '../useInView.js'
import Icon from './Icon.jsx'

const journey = [
  {
    step: '01',
    title: 'Programming foundations',
    text: 'Started with Java, Python, HTML, CSS and JavaScript.',
  },
  {
    step: '02',
    title: 'Building real projects',
    text: 'Console games, websites, StaySync (a boarding house management system) and Climbex, a PHP + MySQL marketplace.',
  },
  {
    step: '03',
    title: 'Expanding my stack',
    text: 'React (this portfolio) and Laravel, with Git, GitHub, XAMPP and Netlify.',
  },
  {
    step: '04',
    title: 'The goal',
    text: 'Becoming a full-stack developer who can build complete web applications.',
    current: true,
  },
]

export default function About() {
  const [sectionRef, visible] = useInView(0.12)

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`about-section ${visible ? 'is-visible' : ''}`}
    >
      <div className="about-header">
        <span className="section-eyebrow">About me</span>
        <h2 className="section-title">
          My <span className="text-accent">developer journey</span>
        </h2>
        <p className="section-intro">Code, projects and how I got here.</p>
      </div>

      <div className="bento">
        {/* Intro */}
        <article className="bento-tile bento-intro" style={{ '--i': 0 }}>
          <span className="bento-label">Aspiring full-stack developer</span>
          <h3>Every project brings me closer to my goal.</h3>
          <p>
            I'm a second-year BSIT student at Caraga State University – Cabadbaran Campus,
            building software hands-on. From console applications to database-driven web
            projects, I turn ideas into software people can actually use.
          </p>
        </article>

        {/* Education */}
        <article className="bento-tile bento-edu" style={{ '--i': 1 }}>
          <span className="bento-icon" aria-hidden="true">
            <Icon name="graduation-cap" />
          </span>
          <span className="bento-label">Education</span>
          <h3>Caraga State University</h3>
          <p>BS Information Technology</p>
          <div className="bento-meta">
            <span>Cabadbaran Campus</span>
            <span className="bento-pill">2nd year · Ongoing</span>
          </div>
        </article>

        {/* Journey timeline */}
        <article className="bento-tile bento-journey" style={{ '--i': 2 }}>
          <span className="bento-label">The journey so far</span>
          <ol className="timeline">
            {journey.map((item) => (
              <li key={item.step} className={item.current ? 'is-current' : ''}>
                <span className="timeline-step">{item.step}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </article>

        {/* Motto */}
        <article className="bento-tile bento-quote" style={{ '--i': 3 }}>
          <Icon name="quote-left" className="bento-quote-mark" />
          <p>Build it, test it, make it better. Then build the next one.</p>
          <span className="bento-sign">— Jesriel</span>
        </article>
      </div>
    </section>
  )
}
