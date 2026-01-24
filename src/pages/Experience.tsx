import type { Experience } from '../types'

interface ExperienceProps {
  experiences: Experience[]
}

export default function Experience({ experiences }: ExperienceProps) {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="section-header">
          <div className="section-number">04</div>
          <h2 className="section-title">EXPERIENCE</h2>
          <div className="section-line"></div>
        </div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-period">{exp.period}</div>
                <h3 className="timeline-title">{exp.title}</h3>
                <div className="timeline-company">{exp.company}</div>
                <ul className="timeline-list">
                  {exp.description.map((desc, descIndex) => (
                    <li key={descIndex}>{desc}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
