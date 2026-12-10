'use client'

import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const messages = [
  'I turn curious ideas into thoughtful visual worlds.',
  'The best ideas begin with listening, and a little room to play.',
  'Here is to making meaningful things, together.',
]

type Stage = 'typing' | 'pressing' | 'sealing'

export function AboutLetter() {
  const ref = useRef<HTMLDivElement>(null)
  const onScreen = useInView(ref, { amount: 0.35 })
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState(0)
  const [stage, setStage] = useState<Stage>('typing')
  const message = messages[index]
  const shown = reduceMotion ? message : message.slice(0, typed)
  const finished = shown.length === message.length

  useEffect(() => {
    if (!onScreen || reduceMotion) return

    let delay: number
    let next: () => void
    if (stage === 'typing' && typed < message.length) {
      delay = 75 + (/[,.]/.test(message[typed - 1] ?? '') ? 360 : 0)
      next = () => setTyped((count) => count + 1)
    } else if (stage === 'typing') {
      delay = 1400
      next = () => setStage('pressing')
    } else if (stage === 'pressing') {
      delay = 800
      next = () => setStage('sealing')
    } else {
      delay = 4800
      next = () => {
        setIndex((current) => (current + 1) % messages.length)
        setTyped(0)
        setStage('typing')
      }
    }
    const timer = window.setTimeout(next, delay)
    return () => window.clearTimeout(timer)
  }, [onScreen, reduceMotion, stage, typed, message])

  return (
    <div ref={ref} className="about-letter" aria-label="A note from Vaibhavi">
      <p className="sr-only">A note from Vaibhavi: {messages.join(' ')}</p>
      <div className="about-letter-stage" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          {stage !== 'sealing' ? (
            <motion.div
              key={`sheet-${index}`}
              className="about-letter-sheet"
              initial={reduceMotion ? false : { opacity: 0, y: 28, rotate: -1.4 }}
              animate={{ opacity: 1, y: 0, rotate: -1.4 }}
              exit={{ opacity: 0, y: 40, scale: 0.94 }}
              transition={{ duration: reduceMotion ? 0 : 0.75 }}
            >
              <p className="about-letter-eyebrow">A note from me</p>
              <span className={`about-letter-stamp${finished ? ' is-ready' : ''}${stage === 'pressing' ? ' is-pressed' : ''}`}>Made<br />with<br />care</span>
              <p className="about-letter-greeting">Dear you,</p>
              <p className="about-letter-message">{shown}{stage === 'typing' && !reduceMotion && <span className="about-letter-caret" />}</p>
              <p className="about-letter-meta">Note {String(index + 1).padStart(2, '0')} / 03</p>
            </motion.div>
          ) : (
            <motion.div key={`envelope-${index}`} className="about-envelope-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: '40%', rotate: 8 }} transition={{ duration: 0.7 }}>
              <p className="about-letter-eyebrow">Sealed with care</p>
              <span className="about-envelope">
                <motion.span className="about-envelope-paper" initial={{ y: '-78%' }} animate={{ y: '6%' }} transition={{ delay: 0.2, duration: 1.05 }} />
                <span className="about-envelope-left" />
                <span className="about-envelope-right" />
                <span className="about-envelope-bottom" />
                <motion.span className="about-envelope-flap" initial={{ rotateX: 180, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} transition={{ delay: 1.2, duration: 0.95 }} />
                <motion.span className="about-envelope-seal" initial={{ scale: 2.2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 2.25, duration: 0.55 }}>VL</motion.span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
