import type { Skill } from '../types'

interface SkillsProps {
  skills: Skill[]
}

export default function Skills({ skills }: SkillsProps) {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-header">
          <div className="section-number">03</div>
          <h2 className="section-title">SKILLS</h2>
          <div className="section-line"></div>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-item">
              <div className="skill-icon">{skill.icon}</div>
              <div className="skill-name">{skill.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
