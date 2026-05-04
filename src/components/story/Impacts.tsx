"use client";

import { useState } from "react";
import { Leaf, HeartPulse, Users } from "lucide-react";
import { motion } from "framer-motion";

const IMPACTS = [
  {
    icon: Leaf,
    category: "Environmental",
    color: "text-green-600",
    bg: "bg-green-50",
    points: [
      {
        label: "Less CO₂ per trip",
        detail:
          "Every 5 km cycled instead of driven avoids roughly 1.5 kg of CO₂ — about 90% less than a car journey of the same distance.",
        source: "Transport Reviews, 2015",
      },
      {
        label: "Cities-wide impact",
        detail:
          "In Shanghai alone, bike-sharing cut 25,000 tonnes of CO₂ emissions in a single year (2016) — equivalent to taking 5,000 cars off the road.",
        source: "Shanghai Municipal Government, 2016",
      },
      {
        label: "Fewer car trips",
        detail:
          "8–20% of bike-share rides directly replace a car journey, depending on the city. In Minneapolis that share reaches nearly one in five trips.",
        source: "Transport Reviews, 2015",
      },
    ],
  },
  {
    icon: HeartPulse,
    category: "Health",
    color: "text-rose-600",
    bg: "bg-rose-50",
    points: [
      {
        label: "Lives saved",
        detail:
          "Bike-sharing programs in the United States prevent an estimated 4.7 premature deaths per year, generating $36 million in annual health savings.",
        source: "Transport Reviews, 2015",
      },
      {
        label: "Activity gap",
        detail:
          "Physically inactive people face a 20–30% higher risk of premature death (WHO). Cycling to work or errands is one of the easiest ways to meet the 150-minute weekly threshold.",
        source: "WHO, 2022",
      },
      {
        label: "Chronic disease risk",
        detail:
          "Regular cycling lowers the risk of cardiovascular disease, type-2 diabetes, and several cancers — conditions responsible for the majority of preventable deaths worldwide.",
        source: "WHO / Lancet",
      },
    ],
  },
  {
    icon: Users,
    category: "Social",
    color: "text-blue-600",
    bg: "bg-blue-50",
    points: [
      {
        label: "Affordable mobility",
        detail:
          "A typical annual bike-share membership costs $100–200 — a fraction of car ownership ($10,000+/year) and often cheaper than a monthly transit pass.",
        source: "NACTO, 2023",
      },
      {
        label: "Reaching underserved areas",
        detail:
          "In London, registered users from the most deprived neighbourhoods doubled as the scheme expanded docking stations into those areas.",
        source: "Wikipedia / Transport for London",
      },
      {
        label: "Reduced congestion",
        detail:
          "Neighbourhoods served by Capital Bikeshare in Washington D.C. recorded a 2–3% reduction in peak-hour traffic congestion.",
        source: "Transport Reviews, 2015",
      },
    ],
  },
];

export default function Impacts() {
  const [flipped, setFlipped] = useState<Set<string>>(new Set());

  const toggle = (key: string) =>
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });

  return (
    <section className="py-24 px-8">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-3xl mb-12 m-auto">
          <motion.p
            className="text-sm uppercase tracking-widest text-primary/40 mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Why it matters
          </motion.p>
          <motion.h2
            className="text-4xl md:text-6xl font-bold text-primary mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          >
            Environmental, health
            <br />
            and social impacts
          </motion.h2>
          <motion.p
            className="text-xl text-primary/60 mb-16 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          >
            Bike-sharing is more than a transport option. The evidence across
            three decades and dozens of cities points to measurable gains for
            the planet, for public health, and for people who need affordable
            mobility the most.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 py-10">
          {IMPACTS.map(({ icon: Icon, category, color, bg, points }, i) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.1 }}
            >
              <div className={`inline-flex p-2.5 rounded-xl ${bg} mb-4`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <h3 className="font-bold text-primary text-lg mb-6">
                {category}
              </h3>

              <div className="space-y-4">
                {points.map((p, idx) => {
                  const key = `${category}-${idx}`;
                  const isFlipped = flipped.has(key);

                  return (
                    <div
                      key={p.label}
                      className="h-44 perspective-[1000px] cursor-pointer"
                      onClick={() => toggle(key)}
                    >
                      <div
                        className={`relative w-full h-full transform-3d transition-transform duration-500 ${
                          isFlipped ? "transform-[rotateY(180deg)]" : ""
                        }`}
                      >
                        {/* Front */}
                        <div
                          className={`absolute inset-0 backface-hidden rounded-xl ${bg} flex flex-col items-center justify-center p-4 text-center`}
                        >
                          <p className={`font-semibold text-lg ${color}`}>
                            {p.label}
                          </p>
                          <p className="text-xs text-primary/30 mt-3">
                            click to reveal
                          </p>
                        </div>

                        {/* Back */}
                        <div className="absolute inset-0 backface-hidden transform-[rotateY(180deg)] rounded-xl bg-white border border-primary/10 shadow-sm p-4 flex flex-col justify-between">
                          <p className="text-sm text-primary/60 leading-relaxed">
                            {p.detail}
                          </p>
                          <p className="text-xs text-primary/30">{p.source}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
