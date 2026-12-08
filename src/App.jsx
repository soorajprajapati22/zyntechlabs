import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './hooks/useTheme'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import ChatBot from './components/ChatBot'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesIndexPage from './pages/ServicesIndexPage'
import ServiceDetailPage from './pages/ServiceDetailPage'
import JobSupportPage from './pages/JobSupportPage'
import TechLaunchPage from './pages/TechLaunchPage'
import ProjectsPage from './pages/ProjectsPage'
import ScriptsPage from './pages/ScriptsPage'
import FaqPage from './pages/FaqPage'
import TestimonialsPage from './pages/TestimonialsPage'
import ContactPage from './pages/ContactPage'
import ContentDetailPage from './pages/ContentDetailPage'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/about/:id" element={<ContentDetailPage type="about" />} />
              <Route path="/services" element={<ServicesIndexPage />} />
              <Route path="/services/:id" element={<ServiceDetailPage />} />
              <Route path="/job-support" element={<JobSupportPage />} />
              <Route path="/techlaunch" element={<TechLaunchPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:id" element={<ContentDetailPage type="projects" />} />
              <Route path="/scripts" element={<ScriptsPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/testimonials" element={<TestimonialsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/values/:id" element={<ContentDetailPage type="values" />} />
              <Route path="/why-us/:id" element={<ContentDetailPage type="why-us" />} />
            </Routes>
          </main>
          <Footer />
          <ChatBot />
          <WhatsAppFloat />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
