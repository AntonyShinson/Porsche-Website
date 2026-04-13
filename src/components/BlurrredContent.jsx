import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const texts = [
  "Porsche 911 — Pure Power with every curve.",
  "Timeless Design crafted to perfection.",
  "Unmatched Performance redefining speed.",
  "Luxury Meets Speed in every detail.",
];

export default function StickyBoxes() {
  return (
    <section className="relative h-[400vh] bg-black text-white">

      {/* Scrolling Text Content */}
      <div className="absolute top-0 left-0 w-full flex flex-col items-center text-center">
        {texts.map((line, i) => {
          const ref = useRef(null);
          const isInView = useInView(ref, { margin: "-20% 0px -20% 0px" }); 
          // 👆 triggers when element hits center-ish

          return (
            <motion.p
              key={i}
              ref={ref}
              initial={{ opacity: 0, filter: "blur(20px)", y: 50 }}
              animate={{
                opacity: isInView ? 1 : 0.1,
                filter: isInView ? "blur(0px)" : "blur(20px)",
                y: isInView ? 0 : 50,
              }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="text-5xl md:text-7xl font-bold text-white/80 my-[40vh] max-w-4xl leading-tight"
            >
              {line}
            </motion.p>
          );
        })}
      </div>
    </section>
  );
}
