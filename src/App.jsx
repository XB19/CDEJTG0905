import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Protection from './components/Protection'
import About from './components/About'
import Actions from './components/Actions'
import Youth from './components/Youth'
import Commitments from './components/Commitments'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollUI from './components/ScrollUI'
import useReveal from './components/useReveal'

export default function App() {
  useReveal()

  // Un lien partagé vers une section (#contact…) défile jusqu'à elle une fois le contenu rendu.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Protection />
        <About />
        <Actions />
        <Youth />
        <Commitments />
        <Contact />
      </main>
      <Footer />
      <ScrollUI />
    </>
  )
}
