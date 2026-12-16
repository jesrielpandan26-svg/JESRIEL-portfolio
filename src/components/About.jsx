import useInView from '../useInView.js'
import { skills } from '../data.js'

const journey = [
  {
    step: '01',
    title: 'Programming foundations',
    text: 'Building my fundamentals through Java, Python, HTML, CSS and JavaScript.',
  },
  {
    step: '02',
    title: 'Building real projects',
    text: 'Console games, websites, StaySync (a boarding house management system) and Climbex, a PHP + MySQL marketplace.',
  },
  {
    step: '03',
    title: 'Expanding my stack',
    text: 'Exploring React and Laravel while using Git, GitHub, XAMPP and Netlify.',
  },
  {
    step: '04',
    title: 'The goal',
    text: 'Becoming a full-stack developer who can build complete web applications.',
    current: true,
  },
]

// "Currently learning" comes from skills marked status: 'Learning' in data.js
const learning = skills.filter((s) => s.status === 'Learning')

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
        <p className="section-intro">Learning. Building. Growing.</p>
      </div>

      <div className="bento">
        {/* Intro */}
        <article className="bento-tile bento-intro" style={{ '--i': 0 }}>
          <span className="bento-label">Aspiring full-stack developer</span>
          <h3>Every project brings me closer to my goal.</h3>
          <p>
            I'm a second-year BSIT student at Caraga State University Cabadbaran Campus,
            developing my programming skills through hands-on experience. From console
            applications to database-driven web projects, I'm continuously learning how to
            turn ideas into useful software.
          </p>
        </article>

        {/* Education */}
        <article className="bento-tile bento-edu" style={{ '--i': 1 }}>
          <span className="bento-icon" aria-hidden="true">
            <i className="fa-solid fa-graduation-cap" />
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

        {/* Currently learning */}
        <article className="bento-tile bento-learning" style={{ '--i': 3 }}>
          <span className="bento-label">
            <span className="live-dot" aria-hidden="true" /> Currently learning
          </span>
          <ul className="learning-list">
            {learning.map((skill) => (
              <li key={skill.name}>
                <img src={skill.icon} alt="" width="28" height="28" />
                <div>
                  <strong>{skill.name}</strong>
                  <small>{skill.desc}</small>
                </div>
              </li>
            ))}
          </ul>
        </article>

        {/* Motto */}
        <article className="bento-tile bento-quote" style={{ '--i': 4 }}>
          <i className="fa-solid fa-quote-left bento-quote-mark" aria-hidden="true" />
          <p>My journey is still unfolding — and I'm excited about what I'll build next.</p>
          <span className="bento-sign">— Jesriel</span>
        </article>
      </div>
    </section>
  )
}
