"use client";

import { useState, useEffect } from "react";
import demoWebsites from "./demoWebsitesData";

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % demoWebsites.length);
        setFade(true);
      }, 500);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  const handleDotClick = (idx) => {
    setFade(false);
    setTimeout(() => {
      setCurrent(idx);
      setFade(true);
    }, 300);
  };

  const { image, title, description, url } = demoWebsites[current];

  return (
    <div className="relative w-full w-full md:max-w-lg mx-auto flex flex-col items-center mt-8 md:mt-20 mb-8">
      <a href={url} target="_blank" rel="noopener noreferrer" className="block w-full">
        <img
          src={image}
          alt={title}
          className={`w-full h-56 md:h-80 object-cover rounded-xl shadow-lg transition-opacity duration-[1800ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${fade ? "opacity-100" : "opacity-0"}`}
          style={{ background: "#fafbfc" }}
        />
      </a>

      <div className="mt-4 md:mt-8 text-center min-h-[140px]">
        <h3 className="text-xl md:text-2xl font-bold text-white drop-shadow mb-1">{title}</h3>
        <p className="text-base md:text-lg text-white/90 drop-shadow max-w-md mx-auto">{description}</p>
      </div>
    </div>
  );
}
