import React, { useState } from 'react'
import { skills } from '../data'
import './SkillDevelopment.css'

export default function SkillDevelopment() {
  const [active, setActive] = useState(null)

  return (
    <div>
      <div className="page-hero">
        <div className="container"><h1>Skill Development</h1><p>Build the skills that every employer looks for — from programming to leadership.</p></div>
      </div>

      <section className="section-sm">
        <div className="container">
          <div className="skills-grid grid-2">
            {skills.map(s => (
              <div key={s.name} className={`skill-card card ${active === s.name ? 'skill-card--open' : ''}`}>
                <div className="skill-card__head" onClick={() => setActive(active === s.name ? null : s.name)}>
                  <div className="skill-card__icon" style={{ background: s.color + '18', color: s.color }}>{s.emoji}</div>
                  <div>
                    <h3>{s.name}</h3>
                    <div className="skill-card__for">
                      {s.relevantFor.slice(0, 2).map(f => <span key={f} className="badge badge-blue">{f}</span>)}
                      {s.relevantFor.length > 2 && <span className="badge badge-amber">+{s.relevantFor.length - 2} more</span>}
                    </div>
                  </div>
                  <span className="skill-card__toggle">{active === s.name ? '−' : '+'}</span>
                </div>

                {active === s.name && (
                  <div className="skill-card__body">
                    <p>{s.description}</p>
                    <div className="skill-section">
                      <h4>Learning Path</h4>
                      {s.levels.map(l => (
                        <div key={l} className="skill-level">
                          <span className="skill-level__dot" style={{ background: s.color }} />
                          {l}
                        </div>
                      ))}
                    </div>
                    <div className="skill-section">
                      <h4>Free Resources</h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {s.resources.map(r => <span key={r} className="skill-resource">{r}</span>)}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
