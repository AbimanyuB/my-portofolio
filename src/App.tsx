import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Portfolio from './components/Portfolio'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <Experience />
        <Portfolio />
        <Skills />
        <Education />
        <Contact />
      </main>
    </>
  )
}
