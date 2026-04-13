import React, { useEffect, useRef, useState } from "react";
import Img1 from "../assets/porsche6.jpg";
import Img2 from "../assets/porsche7.jpg";

export default function SplitScroll() {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Scroll progress inside this section (0..1)
      const totalScroll = rect.height - windowHeight;
      const scrolled = -rect.top;
      const progress = Math.min(Math.max(scrolled / totalScroll, 0), 1);

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Increase initial offset for bigger gap (image starts below text)
  const initialOffset = 800; // was 100, now 300px

  // Slide up: image moves from initialOffset -> 0px as scrollProgress goes from 0 -> 1
  const translateY = initialOffset * (1 - scrollProgress);

  return (
    <section className="split-section" ref={sectionRef}>
      <div className="split-left">
        <img src={Img2} draggable={false}/>
      </div>
      <div
        className="split-right"
        style={{
          transform: `translateY(${translateY}px)`,
        }}
      >
        <img src={Img1} style={{ borderRadius: "20px" }} alt="Car" draggable={false} />
      </div>
    </section>
  );
}
