import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './hooks/useTheme'
import Navbar from './components/Navbar'
import ScrollToTop from './components/ScrollToTop'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'
import ChatBot from './components/ChatBot'
import HomePage from './pages/HomePage'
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
              <Route path="/about/:id" element={<ContentDetailPage type="about" />} />
              <Route path="/values/:id" element={<ContentDetailPage type="values" />} />
              <Route path="/why-us/:id" element={<ContentDetailPage type="why-us" />} />
              <Route path="/services/:id" element={<ContentDetailPage type="services" />} />
              <Route path="/projects/:id" element={<ContentDetailPage type="projects" />} />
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
