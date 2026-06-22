import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Compass, Menu, X, ChevronDown } from 'lucide-react'
import './Navbar.css'

const navLinks = [
  { label: 'Careers', path: '/careers' },
  { label: 'Quiz', path: '/quiz' },
  { label: 'Exams', path: '/exams' },
  { label: 'Scholarships', path: '/scholarships' },
  {
    label: 'More', children: [
      { label: 'Learning Resources', path: '/resources' },
      { label: 'Colleges', path: '/colleges' },
      { label: 'Skill Development', path: '/skills' },
      { label: 'FAQs', path: '/faqs' },
    ]
  },
  { label: 'Admin', path: '/admin' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false); setDropOpen(false) }, [location])

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand">
          <Compass size={28} strokeWidth={2} />
          <span>Career<strong>Compass</strong></span>
        </Link>

        <ul className={`navbar__links ${open ? 'navbar__links--open' : ''}`}>
          {navLinks.map(link => link.children ? (
            <li key={link.label} className="navbar__item navbar__item--drop">
              <button className="navbar__drop-btn" onClick={() => setDropOpen(v => !v)}>
                {link.label} <ChevronDown size={14} />
              </button>
              {dropOpen && (
                <ul className="navbar__dropdown">
                  {link.children.map(c => (
                    <li key={c.path}>
                      <Link to={c.path} className={location.pathname === c.path ? 'active' : ''}>{c.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ) : (
            <li key={link.path} className="navbar__item">
              <Link to={link.path} className={location.pathname === link.path ? 'active' : ''}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link to="/quiz" className="btn-primary navbar__cta">Take Quiz</Link>

        <button className="navbar__hamburger" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </nav>
  )
}
