import GlowBackground from './components/GlowBackground.jsx'
import Loader from './components/Loader.jsx'
import Header from './components/Header.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Certificates from './components/Certificates.jsx'
import ScrollEffects from './components/ScrollEffects.jsx'

export default function App() {
  return (
    <>
      <GlowBackground />
      <Loader />
      <ScrollEffects />
      <Header />
      <Home />
      <About />
      <Skills />
      <Projects />
      <Certificates />
      <Contact />
    </>
  )
}