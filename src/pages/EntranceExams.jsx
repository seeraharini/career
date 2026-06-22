import React, { useState } from 'react'
import { CheckCircle, ExternalLink } from 'lucide-react'
import { exams } from '../data'
import './EntranceExams.css'

export default function EntranceExams() {
  const [active, setActive] = useState(exams[0].id)
  const exam = exams.find(e => e.id === active)

  return (
    <div>
      <div className="page-hero">
        <div className="container"><h1>Entrance Exams</h1><p>Everything you need to know about India's major entrance examinations — eligibility, patterns, and preparation tips.</p></div>
      </div>

      <section className="section-sm">
        <div className="container exams-layout">
          {/* Sidebar */}
          <div className="exams-sidebar">
            {exams.map(e => (
              <button key={e.id} className={`exam-tab ${active === e.id ? 'exam-tab--active' : ''}`} onClick={() => setActive(e.id)}>
                <span>{e.emoji}</span>
                <div>
                  <strong>{e.name}</strong>
                  <span className={`badge ${e.id === 'jee-main' ? 'badge-blue' : e.id === 'neet' ? 'badge-green' : e.id === 'clat' ? 'badge-purple' : e.id === 'nda' ? 'badge-green' : 'badge-amber'}`}>{e.badge}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Detail */}
          {exam && (
            <div className="exam-detail" key={exam.id}>
              <div className="card exam-card">
                <div className="exam-card__head" style={{ borderColor: exam.color }}>
                  <span className="exam-card__emoji">{exam.emoji}</span>
                  <div>
                    <h2>{exam.name}</h2>
                    <p>{exam.full}</p>
                    <small>Conducted by: <strong>{exam.conductedBy}</strong></small>
                  </div>
                </div>

                <div className="exam-sections">
                  <div className="exam-section">
                    <h3>Eligibility</h3>
                    <p>{exam.eligibility}</p>
                  </div>
                  <div className="exam-section">
                    <h3>Subjects</h3>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                      {exam.subjects.map(s => <span key={s} className="badge badge-blue">{s}</span>)}
                    </div>
                  </div>
                  <div className="exam-section">
                    <h3>Exam Pattern</h3>
                    <p>{exam.pattern}</p>
                  </div>
                  <div className="exam-section">
                    <h3>Preparation Tips</h3>
                    <ul className="exam-tips">
                      {exam.tips.map((t, i) => (
                        <li key={i}><CheckCircle size={15} style={{ color: '#10b981', flexShrink: 0 }} />{t}</li>
                      ))}
                    </ul>
                  </div>
                  <a href={exam.website} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ alignSelf: 'flex-start', display: 'inline-flex', gap: 8 }}>
                    Official Website <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
