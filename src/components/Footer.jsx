import React from 'react'
import { Link } from 'react-router-dom'
import { Compass, Heart } from 'lucide-react'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <div className="footer__logo">
            <Compass size={24} />
            <span>Career<strong>Compass</strong></span>
          </div>
          <p>Helping students navigate their future with confidence and clarity.</p>
        </div>

        <div className="footer__col">
          <h4>Explore</h4>
          <Link to="/careers">Career Explorer</Link>
          <Link to="/quiz">Career Quiz</Link>
          <Link to="/exams">Entrance Exams</Link>
          <Link to="/scholarships">Scholarships</Link>
        </div>

        <div className="footer__col">
          <h4>Learn</h4>
          <Link to="/resources">Learning Resources</Link>
          <Link to="/colleges">Colleges</Link>
          <Link to="/skills">Skill Development</Link>
          <Link to="/faqs">FAQs</Link>
        </div>

        <div className="footer__col">
          <h4>Portal</h4>
          <Link to="/admin">Admin Panel</Link>
        </div>
      </div>
      <div className="footer__bottom">
        <div className="container">
          <p>© 2025 CareerCompass. Made with <Heart size={14} fill="currentColor" /> for students across India.</p>
        </div>
      </div>
    </footer>
  )
}
