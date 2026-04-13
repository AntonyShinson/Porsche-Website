import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import Img1 from "../assets/porsche1.jpg";
import Img2 from "../assets/porsche2.jpg";
import Img3 from "../assets/porsche3.jpg";
import Img4 from "../assets/porsche4.jpg";

export default function TaycanHighlightsCarousel() {
  const images = [Img1, Img2, Img3, Img4];
  const [index, setIndex] = useState(0);
  const refs = useRef([]); // store references to each image
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      let closest = 0;
      let closestOffset = Infinity;

      refs.current.forEach((el, i) => {
        if (el) {
          const rect = el.getBoundingClientRect();
          const offset = Math.abs(rect.left + rect.width / 2 - window.innerWidth / 2);
          if (offset < closestOffset) {
            closestOffset = offset;
            closest = i;
          }
        }
      });

      setIndex(closest);
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, []);


  const handleNavClick = (i) => {
    setIndex(i);
    refs.current[i]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center"
    });
  };

  return (
    <section className="w-screen relative py-10 bg-black">
      {/* Horizontal Strip */}
      <div ref={containerRef} className="overflow-x-auto no-scrollbar scroll-smooth">
        <div className="flex w-max gap-6 px-6">
          {images.map((src, i) => (
            <motion.div
              key={i}
              ref={(el) => (refs.current[i] = el)}
              className={`relative flex-shrink-0 rounded-xl overflow-hidden ${i === index ? "ring-4 ring-black" : ""
                }`}
              style={{ width: "65vw", height: "65vh" }}
              onClick={() => handleNavClick(i)}
            >
              <motion.img
                src={src}
                alt={`Highlight ${i + 1}`}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>

          ))}
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => handleNavClick(i)}
            className={`w-3 h-3 rounded-full transition-all ${i === index ? "bg-white w-6" : "bg-white/50"
              }`}
          />
        ))}
      </div>
    </section>
  );
}
