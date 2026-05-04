"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// Source: Meddin Bike-sharing World Map / Wikipedia "Bicycle-sharing system"
const GROWTH_DATA = [
  { year: 2007, systems: 8 },
  { year: 2008, systems: 15 },
  { year: 2009, systems: 35 },
  { year: 2010, systems: 100 },
  { year: 2011, systems: 180 },
  { year: 2012, systems: 370 },
  { year: 2013, systems: 600 },
  { year: 2014, systems: 712 },
  { year: 2015, systems: 900 },
  { year: 2016, systems: 1000 },
  { year: 2017, systems: 1540 },
  { year: 2018, systems: 1608 },
  { year: 2019, systems: 1700 },
  { year: 2020, systems: 1660 },
  { year: 2021, systems: 1800 },
  { year: 2022, systems: 1900 },
  { year: 2023, systems: 2000 },
];

const MILESTONES = [
  { year: 2007, label: "Vélib', Paris" },
  { year: 2017, label: "Dockless revolution" },
];

const PAD = { left: 52, right: 24, top: 36, bottom: 48 };
const VW = 720;
const VH = 280;
const CW = VW - PAD.left - PAD.right; // chart width
const CH = VH - PAD.top - PAD.bottom; // chart height
const MIN_YEAR = 2007;
const MAX_YEAR = 2023;
const MAX_SYSTEMS = 2200;

const xPos = (year: number) =>
  PAD.left + ((year - MIN_YEAR) / (MAX_YEAR - MIN_YEAR)) * CW;

const yPos = (systems: number) =>
  PAD.top + (1 - systems / MAX_SYSTEMS) * CH;

const BOTTOM_Y = PAD.top + CH;

const areaPath = [
  `M ${xPos(MIN_YEAR)} ${BOTTOM_Y}`,
  ...GROWTH_DATA.map((d) => `L ${xPos(d.year)} ${yPos(d.systems)}`),
  `L ${xPos(MAX_YEAR)} ${BOTTOM_Y}`,
  "Z",
].join(" ");

const linePath = GROWTH_DATA.map(
  (d, i) => `${i === 0 ? "M" : "L"} ${xPos(d.year)} ${yPos(d.systems)}`
).join(" ");

const Y_TICKS = [0, 500, 1000, 1500, 2000];
const X_TICKS = GROWTH_DATA.filter((d) => d.year % 2 === 1); // every odd year

export default function GrowthChart() {
  const [hovered, setHovered] = useState<(typeof GROWTH_DATA)[0] | null>(null);

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${VW} ${VH}`}
        className="w-full h-auto"
        aria-label="Cumulative growth of bike-sharing networks worldwide, 2007–2023"
      >
        {/* Horizontal grid lines */}
        {Y_TICKS.map((tick) => (
          <line
            key={tick}
            x1={PAD.left}
            y1={yPos(tick)}
            x2={PAD.left + CW}
            y2={yPos(tick)}
            stroke="rgba(0,0,0,0.08)"
            strokeWidth="1"
          />
        ))}

        {/* Milestone vertical dashed lines */}
        {MILESTONES.map((m) => (
          <motion.g
            key={m.year}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <line
              x1={xPos(m.year)}
              y1={PAD.top}
              x2={xPos(m.year)}
              y2={BOTTOM_Y}
              stroke="rgba(249,115,22,0.45)"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
            <text
              x={xPos(m.year) + 5}
              y={PAD.top + 12}
              fill="rgba(249,115,22,0.75)"
              fontSize="9.5"
              fontFamily="inherit"
            >
              {m.label}
            </text>
          </motion.g>
        ))}

        {/* Area fill */}
        <motion.path
          d={areaPath}
          fill="rgba(249,115,22,0.12)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
        />

        {/* Line */}
        <motion.path
          d={linePath}
          fill="none"
          stroke="rgba(249,115,22,0.85)"
          strokeWidth="2"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />

        {/* Invisible wider hit targets for hover */}
        {GROWTH_DATA.map((d) => (
          <circle
            key={`hit-${d.year}`}
            cx={xPos(d.year)}
            cy={yPos(d.systems)}
            r="10"
            fill="transparent"
            className="cursor-pointer"
            onMouseEnter={() => setHovered(d)}
            onMouseLeave={() => setHovered(null)}
          />
        ))}

        {/* Visible data points */}
        {GROWTH_DATA.map((d, i) => {
          const isHovered = hovered?.year === d.year;
          return (
            <motion.circle
              key={d.year}
              cx={xPos(d.year)}
              cy={yPos(d.systems)}
              r={isHovered ? 5 : 3}
              fill={isHovered ? "rgb(249,115,22)" : "rgba(249,115,22,0.65)"}
              className="pointer-events-none transition-all duration-100"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                delay: 0.5 + i * 0.05,
              }}
            />
          );
        })}

        {/* Hover tooltip */}
        {hovered && (() => {
          const tx = xPos(hovered.year);
          const ty = yPos(hovered.systems);
          const tipW = 132;
          const tipX = tx > VW - tipW - PAD.right ? tx - tipW - 6 : tx + 10;
          const tipY = ty - 36;
          return (
            <g pointerEvents="none">
              <rect
                x={tipX}
                y={tipY}
                width={tipW}
                height={26}
                rx="5"
                className="fill-primary/80"
              />
              <text
                x={tipX + tipW / 2}
                y={tipY + 17}
                textAnchor="middle"
                fill="white"
                fontSize="11"
                fontFamily="inherit"
              >
                {hovered.year}:{" "}
                {hovered.systems.toLocaleString()} systems
              </text>
            </g>
          );
        })()}

        {/* Y-axis labels */}
        {Y_TICKS.map((tick) => (
          <text
            key={tick}
            x={PAD.left - 8}
            y={yPos(tick) + 4}
            textAnchor="end"
            fill="rgba(0,0,0,0.4)"
            fontSize="10"
            fontFamily="inherit"
          >
            {tick === 0 ? "0" : `${tick / 1000}k`}
          </text>
        ))}

        {/* X-axis labels */}
        {X_TICKS.map((d) => (
          <text
            key={d.year}
            x={xPos(d.year)}
            y={BOTTOM_Y + 18}
            textAnchor="middle"
            fill="rgba(0,0,0,0.4)"
            fontSize="10"
            fontFamily="inherit"
          >
            {d.year}
          </text>
        ))}

        {/* Axes */}
        <line
          x1={PAD.left}
          y1={PAD.top}
          x2={PAD.left}
          y2={BOTTOM_Y}
          stroke="rgba(0,0,0,0.15)"
          strokeWidth="1"
        />
        <line
          x1={PAD.left}
          y1={BOTTOM_Y}
          x2={PAD.left + CW}
          y2={BOTTOM_Y}
          stroke="rgba(0,0,0,0.15)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
