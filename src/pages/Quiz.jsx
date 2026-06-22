import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, RotateCcw } from 'lucide-react'
import './Quiz.css'

const questions = [
  { id: 1, text: 'Do you enjoy solving complex math problems?', yes: ['Engineering', 'Commerce'], no: ['Arts & Design', 'Law'] },
  { id: 2, text: 'Do you like drawing, designing, or creating visual content?', yes: ['Arts & Design'], no: ['Engineering', 'Medicine'] },
  { id: 3, text: 'Do you prefer working with people and helping them?', yes: ['Medicine', 'Government Jobs', 'Law'], no: ['Engineering'] },
  { id: 4, text: 'Are you interested in how the human body works?', yes: ['Medicine', 'Agriculture'], no: ['Commerce', 'Engineering'] },
  { id: 5, text: 'Do you like reading, writing, and debating?', yes: ['Law', 'Government Jobs', 'Arts & Design'], no: ['Engineering'] },
  { id: 6, text: 'Do you enjoy working outdoors or with nature?', yes: ['Agriculture', 'Armed Forces'], no: ['Law', 'Commerce'] },
  { id: 7, text: 'Are you interested in starting your own business?', yes: ['Entrepreneurship', 'Commerce'], no: ['Armed Forces'] },
  { id: 8, text: 'Do you want to serve the nation in uniform?', yes: ['Armed Forces', 'Government Jobs'], no: ['Arts & Design', 'Entrepreneurship'] },
  { id: 9, text: 'Do you enjoy working with computers or technology?', yes: ['Engineering', 'Entrepreneurship'], no: ['Agriculture', 'Armed Forces'] },
  { id: 10, text: 'Do you like working with numbers, budgets, or accounts?', yes: ['Commerce', 'Entrepreneurship'], no: ['Arts & Design'] },
]

const careerMap = {
  'Engineering': { emoji: '💻', desc: 'Explore B.Tech/B.E. programs. Prepare for JEE Main/Advanced.', path: '/careers/software-engineer' },
  'Medicine': { emoji: '🩺', desc: 'MBBS, BDS, BAMS paths await. NEET UG is your key exam.', path: '/careers/doctor' },
  'Law': { emoji: '⚖️', desc: 'BA LLB or LLB programs. CLAT is the entrance to top NLUs.', path: '/careers/lawyer' },
  'Commerce': { emoji: '📊', desc: 'CA, BBA, B.Com, MBA paths. Build financial and business acumen.', path: '/careers/chartered-accountant' },
  'Arts & Design': { emoji: '🎨', desc: 'B.Des, BFA programs. NID, NIFT are top design colleges.', path: '/careers/graphic-designer' },
  'Agriculture': { emoji: '🌾', desc: 'B.Sc Agriculture, ICAR programs. Growing field with great scope.', path: '/careers/agricultural-scientist' },
  'Armed Forces': { emoji: '🪖', desc: 'NDA/CDS exams for officer-level entry. Prestigious and fulfilling.', path: '/careers/army-officer' },
  'Government Jobs': { emoji: '🏛️', desc: 'UPSC, SSC, IBPS — build India while building a stable career.', path: '/careers/ias-officer' },
  'Entrepreneurship': { emoji: '🚀', desc: 'Build your own venture. Study business, find a problem, solve it.', path: '/careers/entrepreneur' },
}

export default function Quiz() {
  const [current, setCurrent] = useState(0)
  const [scores, setScores] = useState({})
  const [done, setDone] = useState(false)

  const answer = (choice) => {
    const q = questions[current]
    const newScores = { ...scores }
    const arr = choice === 'yes' ? q.yes : q.no
    arr.forEach(cat => { newScores[cat] = (newScores[cat] || 0) + 1 })
    setScores(newScores)
    if (current + 1 < questions.length) {
      setCurrent(current + 1)
    } else {
      setDone(true)
    }
  }

  const restart = () => { setCurrent(0); setScores({}); setDone(false) }

  const topResults = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .filter(([, v]) => v > 0)

  if (done) return (
    <div>
      <div className="page-hero">
        <div className="container"><h1>Your Career Matches</h1><p>Based on your answers, here are your top career areas.</p></div>
      </div>
      <section className="section-sm">
        <div className="container">
          <div className="quiz-results">
            {topResults.length === 0 ? (
              <p style={{ color: 'var(--slate)' }}>No strong match found. Try the quiz again!</p>
            ) : topResults.map(([cat, score], i) => {
              const info = careerMap[cat]
              if (!info) return null
              return (
                <div key={cat} className={`result-card card ${i === 0 ? 'result-card--top' : ''}`}>
                  {i === 0 && <span className="result-card__rank">Best Match</span>}
                  <div className="result-card__emoji">{info.emoji}</div>
                  <div>
                    <h3>{cat}</h3>
                    <p>{info.desc}</p>
                    <Link to={info.path} className="result-card__link">Explore this career <ArrowRight size={14} /></Link>
                  </div>
                </div>
              )
            })}
            <button onClick={restart} className="quiz-restart">
              <RotateCcw size={16} /> Retake Quiz
            </button>
          </div>
        </div>
      </section>
    </div>
  )

  const q = questions[current]
  const progress = ((current) / questions.length) * 100

  return (
    <div>
      <div className="page-hero">
        <div className="container"><h1>Career Quiz</h1><p>Answer 10 simple questions to discover which career areas suit you best.</p></div>
      </div>
      <section className="section-sm">
        <div className="container quiz-container">
          <div className="quiz-progress">
            <span>Question {current + 1} of {questions.length}</span>
            <div className="quiz-progress__bar"><div style={{ width: `${progress}%` }} /></div>
          </div>
          <div className="card quiz-card">
            <div className="quiz-card__num">Q{current + 1}</div>
            <h2 className="quiz-card__q">{q.text}</h2>
            <div className="quiz-card__actions">
              <button className="quiz-btn quiz-btn--yes" onClick={() => answer('yes')}>✅ Yes, that's me</button>
              <button className="quiz-btn quiz-btn--no" onClick={() => answer('no')}>❌ Not really</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
