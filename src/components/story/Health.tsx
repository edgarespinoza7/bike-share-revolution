"use client";

import { HeartPulse, CalendarDays, Brain, Flame } from "lucide-react";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface HealthFact {
  stat: string;
  Icon: LucideIcon;
  headline: string;
  body: string;
  source: string;
  accent: string; // tailwind bg class for the icon badge
}

const FACTS: HealthFact[] = [
  {
    stat: "−35%",
    Icon: HeartPulse,
    headline: "Lower cardiovascular risk",
    body: "Just 30 minutes of cycling a day significantly reduces the risk of heart disease and stroke.",
    source: "WHO · British Heart Foundation",
    accent: "bg-rose-100 text-rose-600",
  },
  {
    stat: "−1 day",
    Icon: CalendarDays,
    headline: "Fewer sick days per year",
    body: "Regular cyclists take approximately one fewer sick day per year compared to non-cyclists.",
    source: "Cycling UK",
    accent: "bg-blue-100 text-blue-600",
  },
  {
    stat: "↓",
    Icon: Brain,
    headline: "Less anxiety & depression",
    body: "Cycling measurably reduces symptoms of anxiety and depression, boosting mood through sustained aerobic activity.",
    source: "Mental Health Foundation",
    accent: "bg-violet-100 text-violet-600",
  },
  {
    stat: "3×",
    Icon: Flame,
    headline: "More calories burned",
    body: "Cycling burns 400–600 kcal/hour — three times more than sitting behind a steering wheel.",
    source: "Harvard Medical School",
    accent: "bg-orange-100 text-orange-600",
  },
];

export default function Health() {
  return (
    <section className=" bg-white flex flex-col items-center pt-12 pb-24 px-8">
      <div className="max-w-3xl w-full py-24">
        <motion.p
          className="text-sm uppercase tracking-widest text-primary/40 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          PUBLIC WELLBEING
        </motion.p>
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-primary mb-4 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          Better for Your Body Too
        </motion.h2>
        <motion.p
          className="text-xl text-primary/60 mb-16 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        >
          Cycling isn&apos;t just good for the planet — it&apos;s medicine.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {FACTS.map(({ stat, Icon, headline, body, source, accent }, i) => (
            <motion.div
              key={headline}
              className="border border-accent rounded-2xl p-8 flex flex-col gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 + i * 0.1 }}
            >
              <div className="flex items-center justify-between">
                <p className="text-4xl font-bold text-primary tabular-nums">
                  {stat}
                </p>
                <div className={`p-3 rounded-xl ${accent}`}>
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </div>
              </div>

              <div>
                <p className="font-semibold text-lg text-primary mb-1">
                  {headline}
                </p>
                <p className="text-primary/60 text-sm leading-relaxed">
                  {body}
                </p>
              </div>

              <p className="text-primary/30 text-xs mt-auto">{source}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
