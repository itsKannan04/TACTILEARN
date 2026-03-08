import React, { useState, useRef } from 'react'
import { Volume2, VolumeX, Bot } from 'lucide-react'
import VoiceRecorder from '../components/VoiceRecorder'
import BrailleDisplay from '../components/BrailleDisplay'
import { sendVoiceTranscript } from '../services/api'

export default function VoiceAssistant() {
  const [response, setResponse] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [isSpeaking, setIsSpeaking] = useState(false)
  const audioRef = useRef(null)

  const handleTranscript = async (transcript) => {
    setIsLoading(true)
    setError('')
    setResponse(null)

    try {
      const data = await sendVoiceTranscript(transcript)
      setResponse(data)

      // Auto-speak response
      if (data.response_text && 'speechSynthesis' in window) {
        speakText(data.response_text)
      }

      // Play audio if backend returns audio_url
      if (data.audio_url && audioRef.current) {
        audioRef.current.src = data.audio_url
        audioRef.current.play().catch(() => {})
      }
    } catch (err) {
      // Demo fallback when backend unavailable
      const mockResponse = {
        response_text: `I received your message: "${transcript}". This is a demo response. Connect your FastAPI backend to get real AI responses.`,
        braille_text: transcript,
        audio_url: null,
      }
      setResponse(mockResponse)
      if ('speechSynthesis' in window) speakText(mockResponse.response_text)
    } finally {
      setIsLoading(false)
    }
  }

  const speakText = (text) => {
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.9
    utterance.pitch = 1
    utterance.onstart = () => setIsSpeaking(true)
    utterance.onend = () => setIsSpeaking(false)
    utterance.onerror = () => setIsSpeaking(false)
    window.speechSynthesis.speak(utterance)
  }

  const stopSpeaking = () => {
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }

  return (
    <main id="main-content" className="max-w-2xl mx-auto px-4 py-10">
      <header className="mb-8 animate-fade-in">
        <h1
          style={{
            fontFamily: '"Syne", sans-serif',
            fontWeight: 800,
            fontSize: '2rem',
            marginBottom: '8px',
          }}
          className="gradient-text"
        >
          Voice Assistant
        </h1>
        <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
          Speak your question and get an accessible multimodal response.
        </p>
      </header>

      {/* Voice Recorder */}
      <section aria-label="Voice recorder" className="mb-6 animate-fade-in">
        <VoiceRecorder onTranscript={handleTranscript} isLoading={isLoading} />
      </section>

      {/* Loading */}
      {isLoading && (
        <div
          className="rounded-2xl p-6 mb-6 flex items-center gap-4 animate-fade-in"
          style={{ background: '#0d1520', border: '1px solid #1e2d45' }}
          role="status"
          aria-live="polite"
        >
          <div
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              border: '2px solid #00e5ff',
              borderTopColor: 'transparent',
              animation: 'spin 0.7s linear infinite',
            }}
            aria-hidden="true"
          />
          <span style={{ color: '#64748b' }}>Processing your request…</span>
        </div>
      )}

      {/* Response */}
      {response && !isLoading && (
        <div className="space-y-4 animate-fade-in">
          {/* Text response */}
          <section
            aria-label="Assistant response"
            className="rounded-2xl p-6"
            style={{ background: 'linear-gradient(135deg, #0d1520, #111827)', border: '1px solid #1e2d45' }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div
                  className="rounded-lg p-2"
                  style={{ background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.2)' }}
                  aria-hidden="true"
                >
                  <Bot size={16} style={{ color: '#00e5ff' }} />
                </div>
                <span
                  style={{
                    fontFamily: '"Syne", sans-serif',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    color: '#00e5ff',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  Response
                </span>
              </div>

              {/* Audio controls */}
              <button
                onClick={isSpeaking ? stopSpeaking : () => speakText(response.response_text)}
                aria-label={isSpeaking ? 'Stop speaking' : 'Read response aloud'}
                className="flex items-center gap-2 rounded-xl px-4 py-2"
                style={{
                  background: isSpeaking ? 'rgba(255,179,0,0.15)' : 'rgba(255,179,0,0.08)',
                  border: `1px solid ${isSpeaking ? 'rgba(255,179,0,0.5)' : 'rgba(255,179,0,0.2)'}`,
                  color: '#ffb300',
                  cursor: 'pointer',
                  fontSize: '0.8rem',
                  fontFamily: '"Syne", sans-serif',
                  fontWeight: 600,
                  transition: 'all 0.2s',
                }}
              >
                {isSpeaking ? <VolumeX size={14} /> : <Volume2 size={14} />}
                {isSpeaking ? 'Stop' : 'Read Aloud'}
              </button>
            </div>

            <p
              style={{
                fontSize: '1.05rem',
                color: '#cbd5e1',
                lineHeight: 1.8,
                fontFamily: '"DM Sans", sans-serif',
              }}
              aria-live="polite"
            >
              {response.response_text}
            </p>
          </section>

          {/* Braille display */}
          {(response.braille_text || response.response_text) && (
            <BrailleDisplay
              text={response.braille_text || response.response_text}
              label="Braille translation of assistant response"
            />
          )}

          {/* Hidden audio player */}
          {response.audio_url && (
            <div>
              <audio
                ref={audioRef}
                controls
                aria-label="Audio response from assistant"
                className="w-full rounded-xl"
                style={{ accentColor: '#00e5ff' }}
              >
                <source src={response.audio_url} type="audio/mpeg" />
                Your browser does not support audio playback.
              </audio>
            </div>
          )}
        </div>
      )}

      {/* Error */}
      {error && (
        <div
          className="rounded-xl p-4 animate-fade-in"
          style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)' }}
          role="alert"
        >
          <p style={{ color: '#fca5a5' }}>{error}</p>
        </div>
      )}

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </main>
  )
}
