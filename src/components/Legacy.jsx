import React, { useState } from "react";
import { motion } from "framer-motion";
import img1 from '../assets/porsche1.jpg'
import img2 from '../assets/porsche1.jpg'
import img3 from '../assets/porsche1.jpg'
import img4 from '../assets/porsche1.jpg'

const timelineData = [
  { id: 1, year: "1960s", title: "The Rear", img: img1, pos: "0%" },
  { id: 2, year: "1980s", title: "Chassis", img: img1, pos: "33.33%" },
  { id: 3, year: "2000s", title: "Cockpit", img: img1, pos: "66.66%" },
  { id: 4, year: "2020s", title: "The Front", img: img1, pos: "100%" },
];

export default function TimelineSlices() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section className="timeline-section">
      <div className="timeline-container">
        {timelineData.map((item) => (
          <div
            key={item.id}
            className={`timeline-card ${hoveredId === item.id ? "expanded" : hoveredId ? "contracted" : ""}`}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* The image must be wider than the box so it doesn't 
               "stretch" when the box expands. 
            */}
            <img 
              src={item.img} 
              className="timeline-img"
              style={{ objectPosition: item.pos }} 
              alt={item.year}
            />

            <div className="timeline-overlay">
              <span className="year-label">{item.year}</span>
              <div className="details">
                 <h3>{item.title}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}