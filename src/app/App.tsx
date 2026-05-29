import { Route, Routes } from 'react-router-dom'
import { SiteLayout } from './layout/SiteLayout'
import { HomePage } from '../pages/HomePage'
import { ServicesPage } from '../pages/ServicesPage'
import { ProjectsPage } from '../pages/ProjectsPage'
import { InterviewPrepPage } from '../pages/InterviewPrepPage'
import { PlacementHelpPage } from '../pages/PlacementHelpPage'
import { AboutPage } from '../pages/AboutPage'
import { ContactPage } from '../pages/ContactPage'

export function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/interview-prep" element={<InterviewPrepPage />} />
        <Route path="/placement-help" element={<PlacementHelpPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>
    </Routes>
  )
}

