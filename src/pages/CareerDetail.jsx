import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle, BookOpen, TrendingUp, DollarSign, GraduationCap, Target } from 'lucide-react'
import { careers } from '../data'
import './CareerDetail.css'

export default function CareerDetail() {
  const { id } = useParams()
  const career = careers.find(c => c.id === id)

  if (!career) return (
    <div style={{ padding: '120px 24px', textAlign: 'center' }}>
      <h2>Career not found</h2>
      <Link to="/careers" className="btn-primary" style={{ marginTop: 16, display: 'inline-flex' }}>Back to Careers</Link>
    </div>
  )

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <Link to="/careers" className="back-link"><ArrowLeft size={16} /> All Careers</Link>
          <div className="cd-header">
            <span className="cd-emoji">{career.emoji}</span>
            <div>
              <span className="tag">{career.category}</span>
              <h1>{career.title}</h1>
              <p>{career.tagline}</p>
            </div>
          </div>
        </div>
      </div>

      <section className="section-sm">
        <div className="container cd-grid">
          {/* Main */}
          <div className="cd-main">
            <div className="card cd-section">
              <h2>About this Career</h2>
              <p>{career.description}</p>
            </div>

            <div className="card cd-section">
              <h2><Target size={20} /> Required Skills</h2>
              <ul className="cd-skills">
                {career.skills.map(s => (
                  <li key={s}><CheckCircle size={16} style={{ color: '#10b981' }} />{s}</li>
                ))}
              </ul>
            </div>

            <div className="card cd-section">
              <h2><BookOpen size={20} /> Recommended Subjects</h2>
              <div className="cd-tags">
                {career.subjects.map(s => <span key={s} className="cd-subject-tag">{s}</span>)}
              </div>
            </div>

            <div className="card cd-section">
              <h2><GraduationCap size={20} /> Eligibility</h2>
              <p>{career.eligibility}</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="cd-sidebar">
            <div className="card cd-section cd-highlight" style={{ borderTop: `4px solid ${career.color}` }}>
              <h3><DollarSign size={18} /> Average Salary</h3>
              <p className="cd-salary">{career.salary}</p>
            </div>

            <div className="card cd-section">
              <h3><TrendingUp size={18} /> Future Opportunities</h3>
              <div className="cd-tags">
                {career.future.split(',').map(f => <span key={f} className="cd-future-tag">{f.trim()}</span>)}
              </div>
            </div>

            <div className="card cd-section">
              <h3>Relevant Entrance Exams</h3>
              {career.exams.map(e => (
                <div key={e} className="cd-exam-tag">📋 {e}</div>
              ))}
              <Link to="/exams" className="cd-link">View exam details →</Link>
            </div>

            <Link to="/quiz" className="btn-primary cd-quiz-btn">
              Not sure this is right? Take the Quiz
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
