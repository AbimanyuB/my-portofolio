import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Portfolio from './components/Portfolio'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <Portfolio />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
