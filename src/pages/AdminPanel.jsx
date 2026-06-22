import React, { useState } from 'react'
import { Plus, Edit, Trash2, Upload, Bell, LogIn } from 'lucide-react'
import './AdminPanel.css'

const ADMIN_PASS = 'admin123'

const tabs = ['Careers', 'Scholarships', 'Exams', 'Notices']

export default function AdminPanel() {
  const [authed, setAuthed] = useState(false)
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [tab, setTab] = useState('Notices')
  const [notices, setNotices] = useState([
    { id: 1, text: 'NEET UG 2025 registration opens January 15', date: '2025-01-01' },
    { id: 2, text: 'JEE Main Session 1 admit cards available', date: '2025-01-05' },
  ])
  const [noticeText, setNoticeText] = useState('')
  const [editForm, setEditForm] = useState({ title: '', category: '', description: '' })
  const [savedMsg, setSavedMsg] = useState('')

  const login = () => {
    if (pw === ADMIN_PASS) { setAuthed(true); setErr('') }
    else setErr('Incorrect password. (Hint: admin123)')
  }

  const addNotice = () => {
    if (!noticeText.trim()) return
    setNotices(prev => [...prev, { id: Date.now(), text: noticeText, date: new Date().toISOString().split('T')[0] }])
    setNoticeText('')
  }

  const deleteNotice = id => setNotices(prev => prev.filter(n => n.id !== id))

  const saveEdit = () => {
    setSavedMsg('Changes saved successfully!')
    setTimeout(() => setSavedMsg(''), 3000)
  }

  if (!authed) return (
    <div>
      <div className="page-hero">
        <div className="container"><h1>Admin Panel</h1><p>For teachers and career counselors only.</p></div>
      </div>
      <section className="section-sm">
        <div className="container">
          <div className="admin-login card">
            <LogIn size={40} style={{ color: 'var(--amber)' }} />
            <h2>Login to Admin Panel</h2>
            <p>Enter your admin password to continue.</p>
            <input className="input" type="password" placeholder="Admin password" value={pw} onChange={e => setPw(e.target.value)} onKeyDown={e => e.key === 'Enter' && login()} />
            {err && <p className="admin-err">{err}</p>}
            <button className="btn-primary" onClick={login}>Login <LogIn size={16} /></button>
          </div>
        </div>
      </section>
    </div>
  )

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Admin Panel</h1>
          <p>Manage career content, notices, scholarships, and exam information.</p>
        </div>
      </div>

      <section className="section-sm">
        <div className="container">
          <div className="admin-tabs">
            {tabs.map(t => <button key={t} className={`admin-tab ${tab === t ? 'admin-tab--active' : ''}`} onClick={() => setTab(t)}>{t}</button>)}
            <button className="admin-logout" onClick={() => setAuthed(false)}>Logout</button>
          </div>

          {savedMsg && <div className="admin-success">{savedMsg}</div>}

          {/* Notices */}
          {tab === 'Notices' && (
            <div className="admin-section">
              <h2><Bell size={18} /> Manage Notices</h2>
              <div className="admin-notice-form">
                <input className="input" placeholder="Type a new notice or announcement…" value={noticeText} onChange={e => setNoticeText(e.target.value)} />
                <button className="btn-primary" onClick={addNotice}><Plus size={16} /> Add</button>
              </div>
              <div className="admin-list">
                {notices.map(n => (
                  <div key={n.id} className="admin-list-item card">
                    <div>
                      <p>{n.text}</p>
                      <small>{n.date}</small>
                    </div>
                    <button className="admin-del-btn" onClick={() => deleteNotice(n.id)}><Trash2 size={15} /></button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Careers edit */}
          {tab === 'Careers' && (
            <div className="admin-section">
              <h2><Edit size={18} /> Add / Edit Career</h2>
              <div className="admin-form card">
                <div className="form-row">
                  <label>Career Title</label>
                  <input className="input" placeholder="e.g. Data Scientist" value={editForm.title} onChange={e => setEditForm({ ...editForm, title: e.target.value })} />
                </div>
                <div className="form-row">
                  <label>Category</label>
                  <select className="input" value={editForm.category} onChange={e => setEditForm({ ...editForm, category: e.target.value })}>
                    <option value="">Select category</option>
                    {['Engineering', 'Medicine', 'Law', 'Commerce', 'Arts & Design', 'Agriculture', 'Armed Forces', 'Government Jobs', 'Entrepreneurship', 'Vocational Careers'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-row">
                  <label>Description</label>
                  <textarea className="input" rows={4} placeholder="Describe this career…" value={editForm.description} onChange={e => setEditForm({ ...editForm, description: e.target.value })} />
                </div>
                <button className="btn-primary" onClick={saveEdit}>Save Career</button>
              </div>
            </div>
          )}

          {/* Scholarships edit */}
          {tab === 'Scholarships' && (
            <div className="admin-section">
              <h2><Upload size={18} /> Add Scholarship</h2>
              <div className="admin-form card">
                <div className="form-row">
                  <label>Scholarship Name</label>
                  <input className="input" placeholder="e.g. PM Scholarship Scheme" />
                </div>
                <div className="form-row">
                  <label>Type</label>
                  <select className="input">
                    <option>Government</option><option>Merit</option><option>Girls</option><option>Minority</option>
                  </select>
                </div>
                <div className="form-row">
                  <label>Amount</label>
                  <input className="input" placeholder="e.g. ₹10,000/year" />
                </div>
                <div className="form-row">
                  <label>Eligibility</label>
                  <textarea className="input" rows={3} placeholder="Who can apply?" />
                </div>
                <div className="form-row">
                  <label>Deadline</label>
                  <input className="input" type="date" />
                </div>
                <button className="btn-primary" onClick={saveEdit}>Save Scholarship</button>
              </div>
            </div>
          )}

          {/* Exams edit */}
          {tab === 'Exams' && (
            <div className="admin-section">
              <h2><Edit size={18} /> Update Exam Info</h2>
              <div className="admin-form card">
                <div className="form-row">
                  <label>Exam Name</label>
                  <input className="input" placeholder="e.g. CUET 2026" />
                </div>
                <div className="form-row">
                  <label>Important Update</label>
                  <textarea className="input" rows={4} placeholder="What's changed for this year?" />
                </div>
                <div className="form-row">
                  <label>Official Website</label>
                  <input className="input" placeholder="https://" type="url" />
                </div>
                <button className="btn-primary" onClick={saveEdit}>Save Update</button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
