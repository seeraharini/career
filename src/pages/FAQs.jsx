import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../data'
import './FAQs.css'

const cats = ['All', ...new Set(faqs.map(f => f.category))]

export default function FAQs() {
  const [open, setOpen] = useState(null)
  const [cat, setCat] = useState('All')

  const filtered = cat === 'All' ? faqs : faqs.filter(f => f.category === cat)

  return (
    <div>
      <div className="page-hero">
        <div className="container"><h1>Frequently Asked Questions</h1><p>Answers to the most common career-related questions from students across India.</p></div>
      </div>

      <section className="section-sm">
        <div className="container faq-container">
          <div className="explorer-cats" style={{ marginBottom: 28 }}>
            {cats.map(c => <button key={c} className={`cat-btn ${cat === c ? 'cat-btn--active' : ''}`} onClick={() => setCat(c)}>{c}</button>)}
          </div>

          <div className="faq-list">
            {filtered.map((faq, i) => (
              <div key={i} className={`faq-item card ${open === i ? 'faq-item--open' : ''}`}>
                <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
                  <span>{faq.q}</span>
                  <ChevronDown size={18} className="faq-chevron" />
                </button>
                {open === i && (
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                    <span className="tag" style={{ marginTop: 12, display: 'inline-block' }}>{faq.category}</span>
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
