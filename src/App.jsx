import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import CareerExplorer from './pages/CareerExplorer'
import CareerDetail from './pages/CareerDetail'
import Quiz from './pages/Quiz'
import EntranceExams from './pages/EntranceExams'
import Scholarships from './pages/Scholarships'
import LearningResources from './pages/LearningResources'
import Colleges from './pages/Colleges'
import SkillDevelopment from './pages/SkillDevelopment'
import FAQs from './pages/FAQs'
import AdminPanel from './pages/AdminPanel'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/careers" element={<CareerExplorer />} />
          <Route path="/careers/:id" element={<CareerDetail />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/exams" element={<EntranceExams />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/resources" element={<LearningResources />} />
          <Route path="/colleges" element={<Colleges />} />
          <Route path="/skills" element={<SkillDevelopment />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
