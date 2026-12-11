import Hero from '../sections/Hero'
import About from '../sections/About'
import Experience from '../sections/Experience'
import Skills from '../sections/Skills'
import Projects from '../sections/Projects'
import Services from '../sections/Services'
import Education from '../sections/Education'
import Blog from '../sections/Blog'
import Contact from '../sections/Contact'

export default function HomePage({ onOpenResume }) {
  return (
    <>
      <Hero onOpenResume={onOpenResume} />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <Services />
      <Education />
      <Blog />
      <Contact />
    </>
  )
}
