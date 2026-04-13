import { motion } from "framer-motion";
import { useState } from "react";

export default function ParallaxCard({ image, title, description, delay = 0 }) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;
    const rotateX = (y - 0.5) * -15; // smoother tilt
    const rotateY = (x - 0.5) * 15;
    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      className="flex items-center justify-center"
    >
      <div
        className="relative w-80 md:w-96 h-[440px] rounded-2xl 
                   border border-white/30 bg-white/10 backdrop-blur-lg 
                   shadow-xl overflow-hidden cursor-pointer
                   transition-transform duration-500"
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Image */}
        {image && (
          <div className="w-full h-48 overflow-hidden">
            <img
              src={image}
              alt={title || "Card image"}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
            />
          </div>
        )}

        {/* Content */}
        <div className="p-6 flex flex-col justify-center h-[calc(100%-12rem)]">
          {title && (
            <h3 className="text-2xl font-semibold mb-3 text-white tracking-wide drop-shadow-md">
              {title}
            </h3>
          )}
          {description && (
            <p className="text-white/80 text-base leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
