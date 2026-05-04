"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const MILESTONES = [
  {
    year: 1965,
    city: "Amsterdam",
    name: "White Bicycle Plan",
    description:
      "The Provo movement painted 50 bicycles white and left them unlocked for anyone. Stolen within a month — but the idea was born.",
    image: {
      src: "/images/provo-movement-white-bike.jpeg",
      alt: "White bicycle by an Amsterdam canal, inspired by the 1965 Provo White Bicycle Plan",
    },
  },
  {
    year: 1995,
    city: "Copenhagen",
    name: "ByCyklen",
    description:
      "The first large-scale dock-and-ride system, with 300 specially designed bikes whose parts couldn't be used on other bicycles.",
    image: {
      src: "/images/bycyklen.jpg",
      alt: "ByCyklen Copenhagen city bikes with distinctive yellow disc wheels and advertisement panels, 1995",
    },
  },
  {
    year: 1998,
    city: "Rennes",
    name: "Vélo à la Carte",
    description:
      "First system to use magnetic smart cards, introducing automated check-in and registered users — the third-generation model.",
    image: {
      src: "/images/velo_a_la_carte_rennes.jpg",
      alt: "Vélo à la Carte bike sharing station in Rennes, France — the world's first smart-card bike sharing system, 1998",
    },
  },
  {
    year: 2005,
    city: "Lyon",
    name: "Vélo'v",
    description:
      "JCDecaux's 4,000-bike system proved that bike-sharing could be commercially viable at city scale, setting the template for Vélib'.",
    image: {
      src: "/images/velov-lyon.jpg",
      alt: "Vélo'v JCDecaux bike sharing station in Lyon with distinctive red Grand Lyon fenders, launched 2005",
    },
  },
  {
    year: 2007,
    city: "Paris",
    name: "Vélib'",
    description:
      "20,000 bikes, 1,800 stations. Vélib' captured the world's attention and triggered a global wave of bike-sharing programs.",
    image: {
      src: "/images/velib-paris.jpg",
      alt: "Original grey Vélib' bicycles docked at a Paris station, photographed at system launch in July 2007",
    },
  },
  {
    year: 2017,
    city: "China",
    name: "Dockless revolution",
    description:
      "Ofo and Mobike deployed millions of GPS-tracked bikes with no fixed docking. Within a year, 70+ operators ran 16 million shared bikes worldwide.",
    image: {
      src: "/images/dockless-bikeshare-in-tianjin-china.jpg",
      alt: "Dockless bikeshare bikes in Tianjin, China 2017 - Ofo and Mobike",
    },
  },
];

export default function BikeHistoryTimeline() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="relative">
      {/* Vertical line */}
      <motion.div
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
        style={{ originY: 0 }}
        className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-primary/15"
      />

      <div className="flex flex-col gap-0">
        {MILESTONES.map((m, i) => {
          const isActive = active === i;

          return (
            <motion.div
              key={m.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative pl-9 pb-12 last:pb-0"
            >
              {/* Dot */}
              <div
                className={`absolute left-0 top-1 w-4 h-4 rounded-full border-2 transition-all duration-200 ${
                  isActive
                    ? "bg-primary border-primary"
                    : "bg-white border-primary/40"
                }`}
              />

              {/* Label row */}
              <div className="flex items-center gap-2">
                <span className="font-semibold text-primary text-2xl">
                  {m.year}: {m.city}
                </span>
                <button
                  onClick={() => setActive(isActive ? null : i)}
                  className="flex items-center justify-center w-5 h-5 rounded-full border border-primary/30 text-primary/50 hover:border-primary hover:text-primary transition-colors duration-150 focus:outline-none shrink-0"
                  aria-expanded={isActive}
                  aria-label={
                    isActive ? `Collapse ${m.name}` : `Expand ${m.name}`
                  }
                >
                  {isActive ? (
                    <Minus className="w-3 h-3" />
                  ) : (
                    <Plus className="w-3 h-3" />
                  )}
                </button>
              </div>

              {/* Expandable description */}
              <div
                className={`overflow-hidden transition-all duration-200 ${
                  isActive ? "max-h-48 opacity-100 mt-2" : "max-h-0 opacity-0"
                }`}
              >
                <div className="bg-primary/5 rounded-lg overflow-hidden flex">
                  <Image
                    src={m.image.src}
                    alt={m.image.alt}
                    width={400}
                    height={400}
                    className="w-1/3 shrink-0 object-cover self-stretch"
                  />
                  <div className="p-4 flex flex-col justify-center flex-1 min-w-0">
                    <p className="font-semibold text-primary text-sm mb-1">
                      {m.name}
                    </p>
                    <p className="text-sm text-primary/60 leading-relaxed">
                      {m.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
