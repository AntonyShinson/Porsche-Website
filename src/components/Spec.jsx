// components/ModelSpecs.jsx
import React, { useRef, useEffect, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";

const models = {
  Carrera: [
    { label: "Horsepower", value: 379, unit: "hp", max: 700, digits: 0, duration: 1.8 },
    { label: "Torque", value: 450, unit: "Nm", max: 700, digits: 0, duration: 1.6 },
    { label: "Top Speed", value: 293, unit: "km/h", max: 400, digits: 0, duration: 2.0 },
    { label: "0-100 km/h", value: 4.0, unit: "s", max: 10, digits: 1, duration: 1.6 },
  ],
  "GT3 RS": [
    { label: "Horsepower", value: 518, unit: "hp", max: 700, digits: 0, duration: 1.8 },
    { label: "Torque", value: 470, unit: "Nm", max: 700, digits: 0, duration: 1.6 },
    { label: "Top Speed", value: 296, unit: "km/h", max: 400, digits: 0, duration: 2.0 },
    { label: "0-100 km/h", value: 3.0, unit: "s", max: 10, digits: 1, duration: 1.6 },
  ],
  "Turbo S": [
    { label: "Horsepower", value: 640, unit: "hp", max: 700, digits: 0, duration: 1.8 },
    { label: "Torque", value: 800, unit: "Nm", max: 1000, digits: 0, duration: 1.6 },
    { label: "Top Speed", value: 330, unit: "km/h", max: 400, digits: 0, duration: 2.0 },
    { label: "0-100 km/h", value: 2.6, unit: "s", max: 10, digits: 1, duration: 1.6 },
  ],
};

export default function Spec() {
  const [currentModel, setCurrentModel] = useState("Carrera");

  return (
    <section className="bg-black text-white py-24 px-6 flex flex-col items-center">
      {/* Model Selector */}
      <div className="flex gap-6 mb-12">
        {Object.keys(models).map((model) => (
          <button
            key={model}
            onClick={() => setCurrentModel(model)}
            className={`px-6 py-2 rounded-full text-lg font-bold transition ${
              currentModel === model
                ? "bg-red-600 text-white"
                : "bg-white/10 hover:bg-white/20 text-white"
            }`}
          >
            {model}
          </button>
        ))}
      </div>

      {/* Gauges */}
      <div className="flex flex-wrap justify-center gap-12">
        {models[currentModel].map((spec, i) => (
          <Speedometer key={i} spec={spec} delay={i * 0.15} />
        ))}
      </div>
    </section>
  );
}

function Speedometer({ spec, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.55, once: false });

  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const unsubscribe = mv.on("change", (v) => {
      setDisplay(v);
    });
    return () => unsubscribe();
  }, [mv]);

  useEffect(() => {
    let controls;
    if (inView) {
      mv.set(0);
      controls = animate(mv, spec.value, {
        duration: spec.duration ?? 1.8,
        ease: [0.22, 1, 0.36, 1],
        delay,
      });
    } else {
      controls?.stop?.();
      mv.set(0);
    }
    return () => controls?.stop?.();
  }, [inView, mv, spec.value, spec.duration, delay]);

  const radius = 70;
  const circumference = 2 * Math.PI * radius;

  const dashOffset = useTransform(mv, (v) => {
    const pct = Math.max(0, Math.min(1, v / spec.max));
    return circumference - pct * circumference;
  });

  const needleAngle = useTransform(mv, (v) => {
    const pct = Math.max(0, Math.min(1, v / spec.max));
    return pct * 180 - 90;
  });

  const formattedNumber = () => {
    if (spec.digits && spec.digits > 0) {
      return (Math.max(0, display)).toFixed(spec.digits);
    }
    return Math.floor(Math.max(0, display)).toLocaleString();
  };

  return (
    <div
      ref={ref}
      className="flex flex-col items-center"
      style={{ width: 200 }}
    >
      <div style={{ width: 180, height: 100, position: "relative" }}>
        <svg viewBox="0 0 200 100" width="100%" height="100%">
          <path
            d="M10,100 A90,90 0 0,1 190,100"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <motion.path
            d="M10,100 A90,90 0 0,1 190,100"
            fill="none"
            stroke="#f00"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>

        <motion.div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 12,
            width: 2,
            height: 80,
            background: "white",
            transformOrigin: "bottom center",
            rotate: needleAngle,
          }}
        />
      </div>

      <div className="mt-4 text-center">
        <div className="text-4xl font-bold leading-none">
          {formattedNumber()}
          <span className="text-lg ml-2 text-gray-300">{spec.unit}</span>
        </div>
        <div className="text-white/70 mt-2">{spec.label}</div>
      </div>
    </div>
  );
}
