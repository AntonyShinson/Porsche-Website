import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function StickyBoxes() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  // Parallax effect on background content
  const y = useTransform(scrollYProgress, [0, 1], [0, -300]);

  return (
    <section ref={ref} className="relative h-[300vh] bg-black text-white">
      {/* Sticky 3 Boxes */}
      <div className="sticky top-0 flex justify-center gap-8 py-20 z-20">
        <div className="w-64 h-80 border border-white/40 rounded-xl flex items-center justify-center text-xl font-bold">
          Box 1
        </div>
        <div className="w-64 h-80 border border-white/40 rounded-xl flex items-center justify-center text-xl font-bold">
          Box 2
        </div>
        <div className="w-64 h-80 border border-white/40 rounded-xl flex items-center justify-center text-xl font-bold">
          Box 3
        </div>
      </div>

      {/* Scrolling Background Content */}
      <motion.div
        style={{ y }}
        className="absolute top-0 left-0 w-full h-full flex flex-col gap-40 items-center justify-center text-center text-6xl text-white/20 blur-sm"
      >
        <p>Porsche 911 — Pure Power</p>
        <p>Timeless Design</p>
        <p>Unmatched Performance</p>
        <p>Luxury Meets Speed</p>
        <p>The Black Label Edition</p>
      </motion.div>
    </section>
  );
}
