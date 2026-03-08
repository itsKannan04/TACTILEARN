
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mic, BookOpen, ClipboardList, Accessibility } from 'lucide-react'

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition

const navItems = [
  {
    to: '/voice',
    label: 'Voice Assistant',
    description: 'Speak and get accessible responses with braille output',
    icon: Mic,
    color: 'var(--accent-cyan)',
    bg: 'rgba(6, 182, 212, 0.1)',
    border: 'rgba(6, 182, 212, 0.3)',
  },
  {
    to: '/lessons',
    label: 'Lessons',
    description: 'Browse and study interactive accessible learning content',
    icon: BookOpen,
    color: 'var(--accent-purple)',
    bg: 'rgba(168, 85, 247, 0.1)',
    border: 'rgba(168, 85, 247, 0.3)',
  },
  {
    to: '/quiz',
    label: 'Quiz',
    description: 'Test your knowledge with adaptive quizzes',
    icon: ClipboardList,
    color: 'var(--accent-orange)',
    bg: 'rgba(249, 115, 22, 0.1)',
    border: 'rgba(249, 115, 22, 0.3)',
  },
]

export default function Home() {

  const navigate = useNavigate()

  /* AI WELCOME MESSAGE */

  const speakWelcome = () => {

    const message = `
    Welcome to the Multimodal Accessible Learning Platform.
    Where would you like to go?
    You can say Lessons, Quiz, Progress, Teacher Portal, or Voice Assistant.
    Press Enter and speak your choice.
    `

    const speech = new SpeechSynthesisUtterance(message)

    speech.rate = 0.85
    speech.lang = "en-US"

    window.speechSynthesis.speak(speech)
  }

  /* START VOICE NAVIGATION */

  const startListening = () => {

    if(!SpeechRecognition){
      console.log("Speech recognition not supported")
      return
    }

    const recognition = new SpeechRecognition()

    recognition.lang = "en-US"
    recognition.continuous = false

    recognition.onresult = (event)=>{

      const command = event.results[0][0].transcript.toLowerCase()

      if(command.includes("lesson")){
        navigate("/lessons")
      }

      else if(command.includes("quiz")){
        navigate("/quiz")
      }

      else if(command.includes("progress")){
        navigate("/progress")
      }

      else if(command.includes("teacher")){
        navigate("/teacher")
      }

      else if(command.includes("voice")){
        navigate("/voice")
      }

    }

    recognition.start()
  }

  /* KEYBOARD EVENT */

  const handleKey = (e)=>{

    if(e.key === "Enter"){
      startListening()
    }

  }

  useEffect(()=>{

    speakWelcome()

    window.addEventListener("keydown",handleKey)

    return ()=>{
      window.removeEventListener("keydown",handleKey)
    }

  },[])

  return (
    <main id="main-content" className="max-w-6xl mx-auto px-6 py-12 md:py-20">
      {/* Hero */}
      <header className="text-center mb-16 animate-fade-in">
        <div
          className="inline-flex items-center gap-3 rounded-full px-6 py-3 mb-8 glass-card"
        >
          <Accessibility size={18} style={{ color: 'var(--accent-cyan)' }} />
          <span style={{
            fontSize: '0.9rem',
            color: 'var(--accent-cyan)',
            letterSpacing: '0.1em',
            fontFamily: '"Inter", sans-serif',
            fontWeight: 600
          }}>
            ACCESSIBILITY FIRST
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight" style={{
          fontFamily: '"Inter", sans-serif',
          letterSpacing: '-0.02em',
        }}>
          <span className="gradient-text">Multimodal</span>
          <br />
          <span style={{ color: 'var(--text-primary)' }}>Accessible Learning</span>
        </h1>

        <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed" style={{
          color: 'var(--text-secondary)',
          fontFamily: '"Inter", sans-serif',
        }}>
          A platform designed for every learner — voice-powered, braille-ready, and fully keyboard navigable.
        </p>

        <button
          onClick={() => navigate('/voice')}
          className="btn-primary text-lg px-8 py-4"
          aria-label="Start exploring the voice assistant"
        >
          Get Started
        </button>
      </header>

      {/* Navigation grid */}
      <nav aria-label="Main navigation" className="animate-fade-in-delay">
        <ul
          role="list"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          style={{ listStyle: 'none', padding: 0, margin: 0 }}
        >
          {navItems.map(({ to, label, description, icon: Icon, color, bg, border }, i) => (
            <li key={to} style={{ animationDelay: `${i * 0.1}s` }}>
              <button
                onClick={() => navigate(to)}
                aria-label={`Navigate to ${label}: ${description}`}
                className="glass-card w-full text-left p-8 card-hover"
                style={{
                  cursor: 'pointer',
                  display: 'block',
                  transition: 'all 0.3s ease',
                }}
              >
                <div className="flex items-start gap-6">
                  <div
                    className="rounded-2xl p-4 flex-shrink-0"
                    style={{ background: bg, border: `1px solid ${border}` }}
                    aria-hidden="true"
                  >
                    <Icon size={28} style={{ color }} />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-xl font-bold mb-3" style={{
                      fontFamily: '"Inter", sans-serif',
                      color: 'var(--text-primary)'
                    }}>
                      {label}
                    </h2>
                    <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {description}
                    </p>
                  </div>
                  <span
                    style={{
                      marginLeft: 'auto',
                      color: 'var(--text-muted)',
                      fontSize: '1.5rem',
                      alignSelf: 'center',
                      transition: 'color 0.2s, transform 0.2s',
                    }}
                    aria-hidden="true"
                  >
                    →
                  </span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </nav>

    </main>
  )
}

