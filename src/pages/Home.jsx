import { Hero, About, Skills } from '../sections/Intro'
import Projects from '../sections/Projects'
import Experience from '../sections/Experience'
import Contact from '../sections/Contact'
import { useLang, useTitle } from '../hooks'
export default function Home() {
  useTitle('Odai Samara | Front-End Developer')
  const { lang } = useLang()
  useTitle(lang === 'ar' ? 'عدي سمارة | مطوّر واجهات أمامية' : 'Odai Samara | Front-End Developer')
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  )
}
