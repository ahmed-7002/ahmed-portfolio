import { BackToTop } from './components/layout/BackToTop'
import { Navbar } from './components/layout/Navbar'
import { Toast } from './components/ui/Toast'
import { useToast } from './hooks/useToast'
import { SceneRoot } from './scene3d/SceneRoot'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'

export default function App() {
  const { toast, show, dismiss } = useToast()

  return (
    <>
      <SceneRoot />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Contact notify={show} />
      </main>
      <Footer />
      <BackToTop />
      <Toast toast={toast} onDismiss={dismiss} />
    </>
  )
}
