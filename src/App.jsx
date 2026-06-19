import Footer from './components/Footer'
import HeroScene from './components/HeroScene'
import Manifesto from './components/Manifesto'
import ProjectSection from './components/ProjectSection'
import StackList from './components/StackList'
import { useEffect, useMemo, useState } from 'react'

const projects = [
  {
    sequence: '01_',
    title: 'Mess Management System',
    description:
      'MERN platform for student mess operations: role-based access, Razorpay payments, JWT auth, Cloudinary uploads, and workflows scaled for 300+ students.',
    stack: ['MongoDB', 'Express', 'React', 'Node', 'Razorpay', 'JWT', 'Cloudinary'],
    visual: 'database',
    link: 'https://github.com/sudhanshu-on/Mess-Management-System',
  },
  {
    sequence: '02_',
    title: 'Real-Time Multi-User Edit Pad',
    description:
      'Flask and React marketplace where mentors publish sessions, peers book time, Razorpay handles checkout, and PostgreSQL keeps the schema honest.',
    stack: ['Flask', 'React', 'PostgreSQL', 'REST API', 'Razorpay'],
    visual: 'payment',
    link: 'https://github.com/sudhanshu-on/Real-Time-Multi-User-Edit-Pad',
  },
  {
    sequence: '03_',
    title: 'Flask Video Clipper',
    description:
      'A focused video clipping tool with a Flask backend, glassmorphism frontend, and a JavaScript interaction layer for quick timeline edits.',
    stack: ['Flask', 'JavaScript', 'HTML', 'CSS', 'Video Tools'],
    visual: 'waveform',
    link: 'https://github.com/sudhanshu-on/Flask-Video-Clipper',
  },
]

function BootSequence() {
  const lines = useMemo(
    () => [
      '> whoami?',
      '> loading_profile.exe',
      'Sudhanshu',
      'full-stack engineer / competitive programming trained',
      'system-design loading...'
    ],
    [],
  )
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [characterIndex, setCharacterIndex] = useState(() =>
    reducedMotion ? lines.at(-1).length : 0,
  )
  const [activeLine, setActiveLine] = useState(() =>
    reducedMotion ? lines.length - 1 : 0,
  )

  useEffect(() => {
    if (reducedMotion) return undefined

    const currentLine = lines[activeLine]
    if (characterIndex < currentLine.length) {
      const timeout = window.setTimeout(() => {
        setCharacterIndex((value) => value + 1)
      }, activeLine < 2 ? 34 : 24)
      return () => window.clearTimeout(timeout)
    }

    if (activeLine < lines.length - 1) {
      const timeout = window.setTimeout(() => {
        setActiveLine((value) => value + 1)
        setCharacterIndex(0)
      }, 220)
      return () => window.clearTimeout(timeout)
    }

    return undefined
  }, [activeLine, characterIndex, lines, reducedMotion])

  const visibleLines = lines.slice(0, activeLine)
  const currentText = lines[activeLine].slice(0, characterIndex)

  return (
    <div className="boot-copy">
      {visibleLines.map((line) =>
        line === 'Sudhanshu' ? (
          <h1 className="boot-name" id="intro-title" key={line}>
            {line}
          </h1>
        ) : (
          <p className="boot-line" key={line}>
            {line}
          </p>
        ),
      )}
      {lines[activeLine] === 'Sudhanshu' ? (
        <h1 className="boot-name" id="intro-title">
          {currentText}
          <span className="cursor-block" aria-hidden="true" />
        </h1>
      ) : (
        <p className="boot-line">
          {currentText}
          <span className="cursor-block" aria-hidden="true" />
        </p>
      )}
      <a className="scroll-cue" href="#projects">
        &gt; scroll down for excitements
      </a>
    </div>
  )
}

function App() {
  return (
    <>
      <HeroScene />
      <main className="page-shell">
        <section className="section-grid boot-section" aria-labelledby="intro-title">
          <BootSequence />
        </section>

        <div id="projects" aria-hidden="true" />
        {projects.map((project) => (
          <ProjectSection key={project.sequence} project={project} />
        ))}

        <StackList />
        <Manifesto />
        <Footer />
      </main>
    </>
  )
}

export default App
