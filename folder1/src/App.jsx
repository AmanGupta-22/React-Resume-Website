import Header from './components/Header'
import AboutSection from './components/AboutSection'
import Skills from './Skills'
import Education from './Education'
import Projects from './Projects'
import Contact from './Contact'
import Toggle from './components/Toggle'
import { useState } from 'react'

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  return (
     <div className={darkMode ? 'dark-theme' : 'light-theme'}>

      <Toggle darkMode={darkMode} setDarkMode={setDarkMode} />
      <div>
        <Header />
        <AboutSection />
        <Skills />
        <Education />
        <Projects />
        <Contact />
      </div>

    </div>

  )
}

export default App

