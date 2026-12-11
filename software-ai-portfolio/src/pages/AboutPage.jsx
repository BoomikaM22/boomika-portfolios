import About from '../sections/About'
import Education from '../sections/Education'
import Skills from '../sections/Skills'
import Contact from '../sections/Contact'

export default function AboutPage() {
  return (
    <div className="pt-20">
      <About showMoreButton={false} />
      <Education />
      <Skills />
      <Contact />
    </div>
  )
}
