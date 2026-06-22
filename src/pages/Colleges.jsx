import React, { useState } from 'react'
import { Search, Star } from 'lucide-react'
import { colleges } from '../data'
import './Colleges.css'

const allCourses = ['All', ...new Set(colleges.map(c => c.course))]
const allStates = ['All', ...new Set(colleges.map(c => c.state))]
const allTypes = ['All', 'Government', 'Private']

export default function Colleges() {
  const [search, setSearch] = useState('')
  const [course, setCourse] = useState('All')
  const [state, setState] = useState('All')
  const [type, setType] = useState('All')

  const filtered = colleges.filter(c => {
    return (
      (course === 'All' || c.course === course) &&
      (state === 'All' || c.state === state) &&
      (type === 'All' || c.type === type) &&
      c.name.toLowerCase().includes(search.toLowerCase())
    )
  })

  return (
    <div>
      <div className="page-hero">
        <div className="container"><h1>College Finder</h1><p>Search top colleges across India by course, state, and type.</p></div>
      </div>

      <section className="section-sm">
        <div className="container">
          <div className="college-filters">
            <div className="explorer-search" style={{ margin: 0, flex: 1 }}>
              <Search size={18} className="explorer-search__icon" />
              <input className="input explorer-search__input" placeholder="Search college name…" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select className="input" value={course} onChange={e => setCourse(e.target.value)}>
              {allCourses.map(c => <option key={c}>{c}</option>)}
            </select>
            <select className="input" value={state} onChange={e => setState(e.target.value)}>
              {allStates.map(s => <option key={s}>{s}</option>)}
            </select>
            <select className="input" value={type} onChange={e => setType(e.target.value)}>
              {allTypes.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div className="colleges-count">{filtered.length} college{filtered.length !== 1 ? 's' : ''} found</div>

          <div className="colleges-table card">
            <table>
              <thead>
                <tr>
                  <th>College</th>
                  <th>Course</th>
                  <th>State</th>
                  <th>Type</th>
                  <th>Approx. Fees</th>
                  <th>Rating</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(c => (
                  <tr key={c.name}>
                    <td className="college-name">{c.name}</td>
                    <td><span className="badge badge-blue">{c.course}</span></td>
                    <td>{c.state}</td>
                    <td><span className={`badge ${c.type === 'Government' ? 'badge-green' : 'badge-amber'}`}>{c.type}</span></td>
                    <td className="college-fees">{c.fees}</td>
                    <td className="college-rating">{'⭐'.repeat(c.rating)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && <div className="empty-state"><h3>No colleges found</h3><p>Adjust your filters to see results.</p></div>}
          </div>
        </div>
      </section>
    </div>
  )
}
