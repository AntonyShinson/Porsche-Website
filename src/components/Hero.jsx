import { motion } from 'framer-motion'
import GlassBox from './GlassBox.jsx'
import ImageCarousel from './ImageCarousel.jsx'
import SpotlightBackground from './SpotlightBackground.jsx'

export default function Hero() {
  return (
    <header id="top" className="relative min-h-[90vh] pt-0 md:pt-0 flex items-center justify-center">
      <div className="absolute inset-0 bg-carbon"></div>
      <div className="absolute inset-0 bg-grid opacity-[0.03] bg-grid bg-[length:32px_32px]"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black"></div>

      <div className="relative w-full">

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: [0.22,1,0.36,1] }}
          className="mt-10"
        >
          <SpotlightBackground/>
        </motion.div>

        <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-8">
      <GlassBox
        image="https://source.unsplash.com/600x400/?porsche,car"
        title="Heritage Meets Innovation"
      >
        A timeless design language, reimagined for the electric era.
      </GlassBox>

      <GlassBox
        image="https://source.unsplash.com/600x400/?porsche,interior"
        title="Crafted Interiors"
      >
        Experience the fusion of tradition and technology inside every detail.
      </GlassBox>

      <GlassBox
        image="https://source.unsplash.com/600x400/?porsche,speed"
        title="Unmatched Performance"
      >
        Lightning-fast acceleration paired with precision engineering.
      </GlassBox>
    </section>

    <ImageCarousel
  images={[
    "https://source.unsplash.com/1200x800/?porsche,911",
    "https://source.unsplash.com/1200x800/?porsche,interior",
    "https://source.unsplash.com/1200x800/?porsche,track"
  ]}
/>


        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: [0.22,1,0.36,1] }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a href="#design" className="px-6 py-3 rounded-full bg-white text-black font-semibold tracking-wide hover:bg-silver transition">Explore</a>
          <a href="#build" className="px-6 py-3 rounded-full border border-white/40 hover:border-white transition">Build Your Concept</a>
          <span className="text-white/50 text-xs tracking-widest uppercase">Scroll • Discover</span>
        </motion.div>
      </div>
    </header>
  )
}
