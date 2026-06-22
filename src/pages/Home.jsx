import React from 'react'
import { Link } from 'react-router-dom'
import { Compass, ArrowRight, BookOpen, Award, GraduationCap, Zap, HelpCircle, Building, Target, FileText } from 'lucide-react'
import './Home.css'

const features = [
  { icon: <Target size={24} />, label: 'Career Explorer', desc: 'Browse 10+ career paths with detailed guidance', path: '/careers', color: '#3b82f6' },
  { icon: <Zap size={24} />, label: 'Career Quiz', desc: 'Discover which career suits your interests', path: '/quiz', color: '#f59e0b' },
  { icon: <FileText size={24} />, label: 'Entrance Exams', desc: 'JEE, NEET, CLAT, NDA and more', path: '/exams', color: '#10b981' },
  { icon: <Award size={24} />, label: 'Scholarships', desc: '8+ scholarships for every category', path: '/scholarships', color: '#8b5cf6' },
  { icon: <BookOpen size={24} />, label: 'Learning Resources', desc: 'Free resources for every subject', path: '/resources', color: '#ec4899' },
  { icon: <Building size={24} />, label: 'Colleges', desc: 'Explore top colleges across India', path: '/colleges', color: '#dc2626' },
  { icon: <GraduationCap size={24} />, label: 'Skill Development', desc: 'Build skills employers want', path: '/skills', color: '#065f46' },
  { icon: <HelpCircle size={24} />, label: 'FAQs', desc: 'Answers to common career questions', path: '/faqs', color: '#1d4ed8' },
]

const stats = [
  { value: '10+', label: 'Career Paths' },
  { value: '5', label: 'Entrance Exams' },
  { value: '8+', label: 'Scholarships' },
  { value: '15+', label: 'Top Colleges' },
]

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg-compass">
          <Compass size={500} strokeWidth={0.3} />
        </div>
        <div className="container hero__content">
          <div className="hero__text fade-up">
            <span className="tag">For Students · By Educators</span>
            <h1>
              Find Your True<br />
              <span className="hero__highlight">North ↗</span>
            </h1>
            <p>
              Career compass is your all-in-one guide to exploring careers, preparing for entrance exams,
              finding scholarships, and building skills—completely free.
            </p>
            <div className="hero__actions">
              <Link to="/quiz" className="btn-primary">Take the Career Quiz <ArrowRight size={18} /></Link>
              <Link to="/careers" className="btn-outline">Explore Careers</Link>
            </div>
          </div>
        </div>
        <div className="hero__wave">
          <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
            <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#fef9f0" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="home-stats">
        <div className="container">
          <div className="home-stats__grid">
            {stats.map(s => (
              <div key={s.label} className="home-stats__item">
                <span className="home-stats__value">{s.value}</span>
                <span className="home-stats__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="tag">Everything in One Place</span>
            <h2>What CareerCompass Offers</h2>
            <p>All the guidance you need to make informed career decisions, from Class 8 to graduation.</p>
          </div>
          <div className="home-features">
            {features.map(f => (
              <Link to={f.path} key={f.label} className="feature-card card">
                <div className="feature-card__icon" style={{ background: f.color + '18', color: f.color }}>
                  {f.icon}
                </div>
                <h3>{f.label}</h3>
                <p>{f.desc}</p>
                <span className="feature-card__arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta">
        <div className="container home-cta__inner">
          <Compass size={48} className="home-cta__icon" />
          <div>
            <h2>Don't know where to start?</h2>
            <p>Take our 2-minute quiz and get personalised career suggestions based on your interests.</p>
          </div>
          <Link to="/quiz" className="btn-primary">Start the Quiz <ArrowRight size={18} /></Link>
        </div>
      </section>
    </div>
  )
}
