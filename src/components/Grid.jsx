import React, { useState } from "react";
import Img1 from "../assets/porscherace.jpg";
import Img2 from "../assets/porschedesign.jpg";
import Img3 from "../assets/porscheint2.png";
import Img4 from "../assets/porschepower.jpg";

const boxes = [
  {
    id: 1,
    img: Img1,
    title: "Speed",
    points: [
      "Turbocharged engine with high responsiveness",
      "0–100 km/h acceleration in just 3.8 seconds",
      "Top speed reaching an exhilarating 320 km/h",
      "Lightweight chassis for ultimate agility"
    ]
  },
  {
    id: 2,
    img: Img2,
    title: "Design",
    points: [
      "Aerodynamic body",
      "Advanced LED matrix headlights",
      "Sporty, ergonomic interiors",
      "High-quality alloy wheels"
    ]
  },
  {
    id: 3,
    img: Img3,
    title: "Luxury",
    points: [
      "Soft leather seats with customizable support",
      "Ambient interior lighting for perfect mood",
      "Massage seats for maximum comfort during drives",
      "Premium surround sound system for rich audio"
    ]
  },
  {
    id: 4,
    img: Img4,
    title: "Power",
    points: [
      "High-performance V8 engine delivering unmatched power",
      "Optimized torque for responsive acceleration",
      "Racing exhaust system for thrilling sound",
      "Advanced gearbox for smooth and precise shifts"
    ]
  }
];


export default function Grid() {
  const [active, setActive] = useState(null);

  const handleClick = (id) => {
    setActive(id === active ? null : id); // toggle active
  };

  // When active, render the active box first so it becomes top row
  const orderedBoxes = active
    ? [boxes.find((b) => b.id === active), ...boxes.filter((b) => b.id !== active)]
    : boxes;

  return (
    <section className="grid-section">
      <div className={`grid-container ${active ? "active-mode" : ""}`}>
        {orderedBoxes.map((box) => (
          <div
            key={box.id}
            className={`grid-box ${active === box.id ? "active" : ""}`}
            role="button"
            tabIndex={0}
            onClick={() => handleClick(box.id)}  // click on box triggers expansion
            onKeyDown={(e) => e.key === "Enter" && handleClick(box.id)}
          >
            <img src={box.img} alt={box.title} />

            <div className="grid-overlay always-visible">
              <h2>{box.title}</h2>

              {/* Click button: only visible when box is NOT active */}
              {active !== box.id && (
                <button
                  className="click-btn"
                  onClick={(e) => {
                    e.stopPropagation(); // prevent double toggle
                    handleClick(box.id);
                  }}
                >
                  Click
                </button>
              )}

              {/* Show points only when active */}
              {active === box.id && (
                <div className="points-box">
                  <ul>
                    {box.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

        ))}
      </div>
    </section>
  );
}
