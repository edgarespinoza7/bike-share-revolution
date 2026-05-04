"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// Source: European Environment Agency / IPCC
const CAR_G_PER_KM = 120;
const BIKE_G_PER_KM = 21; // includes manufacturing amortisation
const AVG_TRIP_KM = 4; // typical bike-share trip distance
const SAVINGS_G_PER_TRIP = (CAR_G_PER_KM - BIKE_G_PER_KM) * AVG_TRIP_KM; // ~396g

export default function BikeVsCar() {
  const [tripsPerDay, setTripsPerDay] = useState(2);

  const savedGPerYear = tripsPerDay * SAVINGS_G_PER_TRIP * 365;
  const savedKgPerYear = Math.round(savedGPerYear / 1000);
  const equivalentKm = Math.round(savedGPerYear / CAR_G_PER_KM);

  return (
    <section className="min-h-screen bg-primary flex flex-col items-center justify-center py-24 px-8 text-white">
      <div className="max-w-3xl w-full">
        <motion.p
          className="text-sm uppercase tracking-widest text-white/60 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          URBAN EFFICIENCY
        </motion.p>
        <motion.h2
          className="text-4xl md:text-6xl font-bold mb-4 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          One Trip on a Bike vs. One Trip by Car
        </motion.h2>
        <motion.p
          className="text-xl text-white/85 mb-16 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          The environmental case, made visceral and personal.
        </motion.p>

        {/* Comparison cards */}
        <div className="grid grid-cols-2 gap-4 mb-12">
          <motion.div
            className="bg-white/10 border border-white/20 rounded-2xl p-6 md:p-8 flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          >
            <span className="text-5xl mb-4">🚗</span>
            <p className="text-5xl md:text-6xl font-bold tabular-nums">120g</p>
            <p className="text-white/70 mt-3 text-sm leading-snug">
              CO₂ per km
              <br />
              by car
            </p>
          </motion.div>

          <motion.div
            className="bg-white/15 border border-white/30 rounded-2xl p-6 md:p-8 flex flex-col items-center text-center relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
          >
            <div className="absolute inset-0 bg-linear-to-br from-orange-500/20 to-transparent" />
            <span className="text-5xl mb-4 relative">🚲</span>
            <p className="text-5xl md:text-6xl font-bold tabular-nums relative">
              21g
            </p>
            <p className="text-white/70 mt-3 text-sm leading-snug relative">
              CO₂ per km
              <br />
              by bike
            </p>
            <p className="text-orange-300 text-xs mt-2 relative">
              incl. manufacturing
            </p>
          </motion.div>
        </div>

        {/* Reduction callout */}
        <motion.p
          className="text-center text-white/60 mb-12 text-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
        >
          That&apos;s{" "}
          <span className="text-white font-bold text-4xl">
            {Math.round(((CAR_G_PER_KM - BIKE_G_PER_KM) / CAR_G_PER_KM) * 100)}%
          </span>{" "}
          less CO₂ per kilometre.
        </motion.p>

        {/* Slider calculator */}
        <motion.div
          className="bg-white/10 border border-white/20 rounded-2xl p-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
        >
          <div className="flex justify-between items-center mb-6">
            <p className="text-2xl leading-tight max-w-[200px]">
              How many bike trips do you make per day?
            </p>
            <p className="text-6xl font-bold tabular-nums">{tripsPerDay}</p>
          </div>

          <input
            type="range"
            min={1}
            max={10}
            value={tripsPerDay}
            onChange={(e) => setTripsPerDay(Number(e.target.value))}
            className="w-full h-3 rounded-full appearance-none cursor-pointer bg-white/30 
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-yellow-500
              [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:rounded-full 
              [&::-moz-range-thumb]:bg-yellow-500 [&::-moz-range-thumb]:border-0"
          />
          <div className="flex justify-between text-white/30 text-xs mt-1">
            <span>1 trip</span>
            <span>10 trips</span>
          </div>

          <div className="mt-10 text-center">
            <p className="text-white/70 text-xs uppercase tracking-widest mb-3">
              You would save every year
            </p>
            <p className="text-8xl md:text-9xl font-bold tabular-nums text-yellow-500 leading-none">
              {savedKgPerYear.toLocaleString()}
            </p>
            <p className="text-3xl font-bold text-white mt-1">kg of CO₂</p>
            <p className="text-white/60 mt-4 text-sm">
              equivalent to driving{" "}
              <span className="text-white/70 font-semibold">
                {equivalentKm.toLocaleString()} km
              </span>{" "}
              by car
            </p>
          </div>
        </motion.div>

        <motion.p
          className="mt-6 text-white/50 text-xs text-center leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.7 }}
        >
          Sources: European Environment Agency · IPCC · Cycling UK. Car average:
          120g CO₂/km · Bike incl. manufacturing: ~21g CO₂/km · Average
          bike-share trip: 4km.
        </motion.p>
      </div>
    </section>
  );
}
