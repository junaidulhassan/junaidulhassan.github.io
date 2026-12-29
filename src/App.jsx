import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Research from './sections/Research.jsx'
import Projects from './sections/Projects.jsx'
import Publications from './sections/Publications.jsx'
import Experience from './sections/Experience.jsx'
import Education from './sections/Education.jsx'
import Skills from './sections/Skills.jsx'
import Achievements from './sections/Achievements.jsx'
import Certifications from './sections/Certifications.jsx'
import CV from './sections/CV.jsx'
import Contact from './sections/Contact.jsx'

export default function App() {
  // The browser resolves the URL hash before React has rendered the target, so
  // links such as /#projects need one scroll after the first render.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:bg-paper focus:px-3 focus:py-2 focus:text-accent"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} className="mx-auto max-w-[66rem] px-5 outline-none sm:px-8">
        <Hero />
        <About />
        <Research />
        <Projects />
        <Publications />
        <Experience />
        <Education />
        <Skills />
        <Achievements />
        <Certifications />
        <CV />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
