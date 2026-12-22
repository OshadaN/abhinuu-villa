import { AppProvider } from './context/AppContext'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingButtons from './components/FloatingButtons'
import Home from './pages/Home'
import Packages from './pages/Packages'
import Gallery from './pages/Gallery'
import Reviews from './pages/Reviews'
import About from './pages/About'
import Contact from './pages/Contact'
import Excursions from './pages/Excursions'

export default function App() {
  return (
    <AppProvider>
      <a className="skip-link" href="/home" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>
        Skip to content
      </a>
      <Loader />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Home />
        <Packages />
        <Gallery />
        <Excursions />
        <Reviews />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </AppProvider>
  )
}
