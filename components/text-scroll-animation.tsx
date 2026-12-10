'use client'

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'

const words = ['Ideas', 'come', 'together.']
const totalCharacters = words.join('').length

function AnimatedCharacter({ character, index, progress, reducedMotion }: {
  character: string
  index: number
  progress: MotionValue<number>
  reducedMotion: boolean | null
}) {
  const distance = index - (totalCharacters - 1) / 2
  const x = useTransform(progress, [0.1, 0.65], [distance * 32, 0])
  const rotateX = useTransform(progress, [0.1, 0.65], [distance * 22, 0])

  return <motion.span className="scroll-story-character" style={reducedMotion ? undefined : { x, rotateX }}>{character}</motion.span>
}

export function TextScrollAnimation() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const reducedMotion = useReducedMotion()
  let characterIndex = 0

  return (
    <section ref={sectionRef} className="scroll-story" aria-label="Ideas come together">
      <p className="scroll-story-label">A little imagination goes a long way</p>
      <p className="scroll-story-title" aria-hidden="true">
        {words.map((word) => (
          <span className="scroll-story-word" key={word}>
            {Array.from(word, (character) => {
              const index = characterIndex++
              return <AnimatedCharacter key={index} character={character} index={index} progress={scrollYProgress} reducedMotion={reducedMotion} />
            })}
          </span>
        ))}
      </p>
      <p className="scroll-story-caption">Thoughtful design, from the first spark to the final detail.</p>
    </section>
  )
}
