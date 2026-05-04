"use client";

import { useEffect, useState } from "react";

const TOTAL_NETWORKS = 2000;
const TOTAL_COUNTRIES = 60;

function useCountUp(target: number, duration = 1500) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (target === 0) return;
    const steps = 60;
    const stepValue = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current++;
      setCount(Math.min(Math.round(stepValue * current), target));
      if (current >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target, duration]);

  return count;
}

export default function Hero() {
  const networksCount = useCountUp(TOTAL_NETWORKS);
  const countriesCount = useCountUp(TOTAL_COUNTRIES);

  return (
    <section className="relative bg-primary text-white min-h-screen flex flex-col items-center justify-center px-8 text-center">
      <p className="text-md uppercase tracking-widest text-white/50 mb-4">
        A mobility data story
      </p>
      <p className="text-xs uppercase tracking-widest text-white/50 mb-4">
        by Edgar Espinoza
      </p>
      <h1 className="text-5xl md:text-7xl font-bold mb-6 max-w-6xl leading-tight">
        The Bike Share Revolution
      </h1>
      <p className="text-xl md:text-2xl text-white/70 mb-20 max-w-xl">
        This urban mobility solution is everywhere — and it&apos;s growing fast.
      </p>

      <div className="flex gap-16 md:gap-32 flex-wrap justify-center">
        <div className="flex flex-col items-center">
          <p className="text-4xl md:text-7xl  tabular-nums">
            {networksCount.toLocaleString()}+
          </p>
          <p className="text-base text-white/60 mt-3 uppercase tracking-wider">
            systems worldwide
          </p>
        </div>
        <div className="flex flex-col items-center">
          <p className="text-4xl font-medium md:text-7xl tabular-nums">
            {countriesCount}+
          </p>
          <p className="text-base text-white/60 mt-3 uppercase tracking-wider">
            countries
          </p>
        </div>
      </div>

      <div className="absolute bottom-16 flex flex-col items-center gap-2 animate-bounce text-white/40">
        <p className="text-xs uppercase tracking-widest">scroll to explore</p>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 14l-6-6h12l-6 6z" />
        </svg>
      </div>
    </section>
  );
}
