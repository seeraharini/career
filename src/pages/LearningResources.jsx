import React, { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { resources } from '../data'
import './LearningResources.css'

export default function LearningResources() {
  const [active, setActive] = useState(resources[0].subject)
  const res = resources.find(r => r.subject === active)

  return (
    <div>
      <div className="page-hero">
        <div className="container"><h1>Learning Resources</h1><p>Hand-picked free resources for every subject — from NCERT to Harvard courses.</p></div>
      </div>

      <section className="section-sm">
        <div className="container">
          <div className="res-tabs">
            {resources.map(r => (
              <button key={r.subject} className={`res-tab ${active === r.subject ? 'res-tab--active' : ''}`} style={active === r.subject ? { borderColor: r.color, color: r.color } : {}} onClick={() => setActive(r.subject)}>
                <span>{r.emoji}</span> {r.subject}
              </button>
            ))}
          </div>

          {res && (
            <div className="res-grid grid-2" style={{ marginTop: 32 }}>
              {res.links.map(link => (
                <a key={link.name} href={link.url} target="_blank" rel="noopener noreferrer" className="res-card card">
                  <div className="res-card__dot" style={{ background: res.color }} />
                  <div>
                    <h3>{link.name}</h3>
                    <p>{link.desc}</p>
                  </div>
                  <ExternalLink size={16} className="res-card__ext" />
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
