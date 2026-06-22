import React, { useState } from 'react'
import { ExternalLink, Award } from 'lucide-react'
import { scholarships } from '../data'
import './Scholarships.css'

const types = ['All', 'Government', 'Merit', 'Girls', 'Minority']

export default function Scholarships() {
  const [filter, setFilter] = useState('All')
  const filtered = filter === 'All' ? scholarships : scholarships.filter(s => s.type === filter)

  return (
    <div>
      <div className="page-hero">
        <div className="container"><h1>Scholarships</h1><p>Free money for your education. Explore government, merit, girls, and minority scholarships in India.</p></div>
      </div>

      <section className="section-sm">
        <div className="container">
          <div className="scholar-filters">
            {types.map(t => (
              <button key={t} className={`cat-btn ${filter === t ? 'cat-btn--active' : ''}`} onClick={() => setFilter(t)}>{t}</button>
            ))}
          </div>

          <div className="grid-2" style={{ marginTop: 28 }}>
            {filtered.map(s => (
              <div key={s.id} className="scholar-card card">
                <div className="scholar-card__head">
                  <Award size={20} />
                  <span className={`badge ${s.badge}`}>{s.type}</span>
                </div>
                <h3>{s.name}</h3>
                <p className="scholar-amount">💰 {s.amount}</p>
                <p className="scholar-desc">{s.description}</p>
                <div className="scholar-meta">
                  <div><span>Eligibility</span><p>{s.eligibility}</p></div>
                  <div><span>Deadline</span><p>{s.deadline}</p></div>
                </div>
                <a href={s.link} target="_blank" rel="noopener noreferrer" className="scholar-apply">
                  Apply Now <ExternalLink size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
