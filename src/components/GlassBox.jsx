import { motion } from "framer-motion";

export default function GlassBox({ image, title, children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl overflow-hidden border border-white/30 shadow-soft 
                 bg-white/10 backdrop-blur-md hover:bg-white/15 
                 transition-colors duration-300"
    >
      {/* Image */}
      {image && (
        <div className="w-full h-48 md:h-56 overflow-hidden">
          <img
            src={image}
            alt={title || "GlassBox image"}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        {title && (
          <h3 className="font-display text-xl md:text-2xl font-bold mb-3 text-white">
            {title}
          </h3>
        )}
        <div className="text-white/90 text-sm md:text-base leading-relaxed">
          {children}
        </div>
      </div>
    </motion.div>
  );
}
