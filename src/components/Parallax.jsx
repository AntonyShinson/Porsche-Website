import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

/**
 * A simple parallax container.
 * Children are placed inside; the background layer translates slower than scroll.
 */
export default function ParallaxSection({ bg, strength = 100, className = '', children, id }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-strength, strength])

  return (
    <section id={id} ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        aria-hidden
        style={{ y }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        {bg}
      </motion.div>
      <div className="relative">{children}</div>
    </section>
  )
}
