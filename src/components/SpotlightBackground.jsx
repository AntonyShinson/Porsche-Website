import { useState } from "react";
import { motion } from "framer-motion";
import porsche1 from "../assets/porsche17.png";

export default function SpotlightBackground({ alt }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isHover, setIsHover] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const title="Porsche 911"
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.09, // delay per letter
      },
    },
  };

  // Each character animation
  const child = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },};

  return (
    <div
      className="relative w-screen h-[90vh] bg-black flex flex-col justify-between overflow-hidden m-0 p-0"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      {/* Background spotlight */}
      {isHover && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle 500px at ${pos.x}px ${pos.y}px, rgba(255,255,255,0.6), transparent 80%)`,
          }}
        />
      )}

      {/* Text overlay at top (no absolute) */}
      <div className="z-20 text-center px-6 pt-20">
          <motion.h1 className="text-center">
      {/* Main Title (character-wise animation) */}
      <motion.span
        variants={container}
        initial="hidden"
        animate="visible"
        className="block"
      >
        {title.split("").map((char, i) => (
          <motion.span
            key={i}
            variants={child}
            className="inline-block text-6xl md:text-8xl tracking-tight 
              font-['amsterdamItalic'] non-italic 
              bg-gradient-to-r from-white via-gray-200 to-gray-100 bg-clip-text text-transparent
              drop-shadow-[0_0_25px_rgba(255,255,255,0.25)]"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.span>

      {/* Tagline */}
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="block mt-4 text-2xl md:text-3xl font-light italic tracking-widest 
          text-white/90 relative"
      >
        – Timeless Machine –
        <span className="absolute left-0 right-0 -bottom-2 h-[2px] w-2/3 mx-auto 
          bg-gradient-to-r from-transparent via-white/60 to-transparent" />
      </motion.span>

      {/* Sub Text */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="block mt-6 text-lg md:text-xl font-sans text-white/70 max-w-3xl mx-auto"
      >
        A concept microsite celebrating{" "}
        <span className="text-white">purity</span>,
        <span className="text-white"> power</span>, and{" "}
        <span className="text-white">precision</span>.
      </motion.span>
    </motion.h1>


      </div>

      {/* Porsche image pinned at bottom */}
      <div className="w-full flex justify-center">
        <img
          src={porsche1}
          alt={alt}
          className="relative z-10 w-full h-auto object-contain"
        />
      </div>
    </div>
  );
}
