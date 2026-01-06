import './App.css'
import Navbar from './components/navbar'
import Hero from './components/hero'
import About from './components/About'
import ProjectsSection from './components/Projects'
import Contact from './components/Contact'
import Footer from  './components/Footer'

function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <ProjectsSection/>
      <Contact />
      <Footer/>
    </>
  )
}

export default App
