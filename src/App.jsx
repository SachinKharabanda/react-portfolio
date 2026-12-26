import { useEffect, useState } from 'react'
import Home from './components/home/home'
import Navbar from './components/navbar/navbar'
import Projects from './components/projects/projects'
import Skills from './components/skills/skills'
import Writing from './components/writing/writing'
import './App.css'

function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <>
      <Navbar
        theme={theme}
        onToggleTheme={() =>
          setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
        }
      />
      <main>
        <Home />
        <Projects />
        <Skills />
        <Writing />
      </main>
    </>
  )
}

export default App
