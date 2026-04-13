import { motion } from 'framer-motion'
import porscheLogo from '../assets/logo.png'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/30 bg-black/60 border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-extrabold tracking-wider">
          <img className="w-[170px]" src={porscheLogo}/>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm uppercase tracking-widest">
          <a href="#design" className="hover:text-accent">Design</a>
          <a href="#performance" className="hover:text-accent">Performance</a>
          <a href="#craft" className="hover:text-accent">Craft</a>
          <a href="#innovation" className="hover:text-accent">Innovation</a>
        </div>
        <a href="#build" className="text-xs md:text-sm px-4 py-2 rounded-full border border-white/20 hover:border-white/60 transition">
          Build Your Concept
        </a>
      </div>
    </motion.nav>
  )
}
