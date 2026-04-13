import { motion } from 'framer-motion'

export default function TransparentBox({ title, children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -100px 0px" }}
      transition={{ delay, duration: 0.6, ease: [0.22,1,0.36,1] }}
      className="bg-transparent border border-white/40 text-white p-6 md:p-8 rounded-2xl backdrop-blur-sm hover:border-white shadow-soft"
    >
      {title && (
        <h3 className="font-display text-xl md:text-2xl mb-3 tracking-wide">{title}</h3>
      )}
      <div className="text-sm md:text-base leading-relaxed text-white/90">
        {children}
      </div>
    </motion.div>
  )
}
