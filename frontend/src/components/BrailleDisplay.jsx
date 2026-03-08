import React from 'react'

// Unicode Braille block starts at U+2800
// This maps ASCII printable chars to braille dot patterns
const BRAILLE_MAP = {
  ' ': '⠀', 'a': '⠁', 'b': '⠃', 'c': '⠉', 'd': '⠙', 'e': '⠑',
  'f': '⠋', 'g': '⠛', 'h': '⠓', 'i': '⠊', 'j': '⠚', 'k': '⠅',
  'l': '⠇', 'm': '⠍', 'n': '⠝', 'o': '⠕', 'p': '⠏', 'q': '⠟',
  'r': '⠗', 's': '⠎', 't': '⠞', 'u': '⠥', 'v': '⠧', 'w': '⠺',
  'x': '⠭', 'y': '⠽', 'z': '⠵',
  '1': '⠂', '2': '⠆', '3': '⠒', '4': '⠲', '5': '⠢',
  '6': '⠖', '7': '⠶', '8': '⠦', '9': '⠔', '0': '⠴',
  ',': '⠠', '.': '⠨', '!': '⠮', '?': '⠿', ':': '⠰',
  ';': '⠤', '-': '⠤', '\'': '⠄', '"': '⠐',
}

const toBraille = (text) => {
  return text
    .toLowerCase()
    .split('')
    .map((char) => BRAILLE_MAP[char] || '⠿')
    .join('')
}

export default function BrailleDisplay({ text, label = 'Braille output' }) {
  if (!text) return null

  const brailleText = toBraille(text)
  const words = text.toLowerCase().split(' ')
  const brailleWords = brailleText.split('⠀')

  return (
    <section
      aria-label={label}
      className="rounded-2xl overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0d1520, #111827)',
        border: '1px solid #1e2d45',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center gap-3 px-5 py-3"
        style={{ borderBottom: '1px solid #1e2d45', background: 'rgba(0,229,255,0.04)' }}
      >
        <span style={{ color: '#00e5ff', fontSize: '1.1rem' }}>⠿</span>
        <span
          style={{
            fontFamily: '"Syne", sans-serif',
            fontWeight: 700,
            fontSize: '0.75rem',
            letterSpacing: '0.15em',
            color: '#00e5ff',
            textTransform: 'uppercase',
          }}
        >
          Braille Translation
        </span>
      </div>

      {/* Braille characters */}
      <div className="p-5">
        <div
          aria-label={`Braille: ${text}`}
          className="p-4 rounded-xl mb-4"
          style={{ background: '#0a0e1a', border: '1px solid #1e2d45' }}
        >
          <p
            className="break-words leading-relaxed"
            style={{
              fontFamily: '"DM Mono", monospace',
              fontSize: '2rem',
              color: '#f0f4ff',
              letterSpacing: '0.2em',
              lineHeight: 1.8,
              userSelect: 'all',
            }}
            role="text"
            aria-label={`Braille characters for: ${text}`}
          >
            {brailleText}
          </p>
        </div>

        {/* Word-by-word breakdown */}
        <div>
          <p
            style={{
              fontFamily: '"Syne", sans-serif',
              fontSize: '0.7rem',
              letterSpacing: '0.12em',
              color: '#475569',
              textTransform: 'uppercase',
              marginBottom: '10px',
            }}
          >
            Word breakdown
          </p>
          <div className="flex flex-wrap gap-2">
            {words.map((word, i) => (
              <div
                key={i}
                className="rounded-lg overflow-hidden"
                style={{ border: '1px solid #1e2d45' }}
                title={`"${word}" in braille`}
              >
                <div
                  className="px-3 py-1"
                  style={{ background: 'rgba(179,136,255,0.08)', borderBottom: '1px solid #1e2d45' }}
                >
                  <span style={{ fontSize: '1.1rem', fontFamily: '"DM Mono", monospace', color: '#b388ff', letterSpacing: '0.1em' }}>
                    {brailleWords[i] || ''}
                  </span>
                </div>
                <div className="px-3 py-1" style={{ background: 'rgba(0,0,0,0.3)' }}>
                  <span style={{ fontSize: '0.7rem', color: '#64748b', fontFamily: '"DM Mono", monospace' }}>
                    {word}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
