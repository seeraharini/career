import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ArrowRight } from 'lucide-react'
import { careers, categories } from '../data'
import './CareerExplorer.css'

export default function CareerExplorer() {
  const [search, setSearch] = useState('')
  const [cat, setCat] = useState('All')

  const filtered = careers.filter(c => {
    const matchCat = cat === 'All' || c.category === cat
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Career Explorer</h1>
          <p>Discover careers that match your interests. Each path includes skills, exams, salaries, and future opportunities.</p>
        </div>
      </div>

      <section className="section-sm">
        <div className="container">
          {/* Search */}
          <div className="explorer-search">
            <Search size={18} className="explorer-search__icon" />
            <input className="input explorer-search__input" placeholder="Search careers…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          {/* Category filter */}
          <div className="explorer-cats">
            {categories.map(c => (
              <button key={c} className={`cat-btn ${cat === c ? 'cat-btn--active' : ''}`} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>

          {/* Results */}
          <div className="grid-3" style={{ marginTop: 32 }}>
            {filtered.map(career => (
              <Link to={`/careers/${career.id}`} key={career.id} className="career-card card">
                <div className="career-card__top" style={{ background: career.color + '15' }}>
                  <span className="career-card__emoji">{career.emoji}</span>
                  <span className="career-card__cat tag">{career.category}</span>
                </div>
                <div className="career-card__body">
                  <h3>{career.title}</h3>
                  <p>{career.tagline}</p>
                  <span className="career-card__link">Explore career <ArrowRight size={14} /></span>
                </div>
              </Link>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="empty-state">
              <span style={{ fontSize: '3rem' }}>🔍</span>
              <h3>No careers found</h3>
              <p>Try a different search term or category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
