import React, { useEffect, useRef } from "react";
import Img1 from "../assets/porsche1.jpg";
import Img2 from "../assets/porsche2.jpg";
import Img3 from "../assets/porsche3.jpg";
import Img4 from "../assets/porsche4.jpg";
import Img5 from "../assets/porsche5.jpg";

const images = [Img1, Img2, Img3, Img4, Img5];

export default function Gallery() {
  const refs = useRef([]);
  const sectionRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    // Animate images when they enter viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
          } else {
            entry.target.classList.remove("animate");
          }
        });
      },
      { threshold: 0.3 }
    );

    refs.current.forEach((img) => img && observer.observe(img));

    return () => refs.current.forEach((img) => img && observer.unobserve(img));
  }, []);

  useEffect(() => {
    // Show/hide label only inside this component
    const label = labelRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (label) label.style.display = entry.isIntersecting ? "block" : "none";
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="gallery" ref={sectionRef}>
      <div className="gallery-label" ref={labelRef}>
        <span>Gallery</span></div>
      {images.map((src, i) => (
        <div key={i} className="gallery-item">
          <img
            ref={(el) => (refs.current[i] = el)}
            src={src}
            alt={`car-${i}`}
            className="gallery-img"
            draggable={false}
          />
        </div>
      ))}
    </section>
  );
}
