"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import Link from "next/link";

const TOP_NETWORKS = [
  {
    rank: 1,
    city: "New York",
    country: "United States",
    name: "Citi Bike",
    stations: 1900,
    mapId: "citi-bike-nyc",
  },
  {
    rank: 2,
    city: "Paris",
    country: "France",
    name: "Vélib'",
    stations: 1400,
    mapId: "velib",
  },
  {
    rank: 3,
    city: "London",
    country: "United Kingdom",
    name: "Santander Cycles",
    stations: 800,
    mapId: "santander-cycles",
  },
  {
    rank: 4,
    city: "Chicago",
    country: "United States",
    name: "Divvy",
    stations: 800,
    mapId: "divvy",
  },
  {
    rank: 5,
    city: "Montréal",
    country: "Canada",
    name: "Bixi",
    stations: 700,
    mapId: "bixi-montreal",
  },
  {
    rank: 6,
    city: "Washington D.C.",
    country: "United States",
    name: "Capital Bikeshare",
    stations: 700,
    mapId: "capital-bikeshare",
  },
  {
    rank: 7,
    city: "Toronto",
    country: "Canada",
    name: "Bike Share Toronto",
    stations: 625,
    mapId: "bike-share-toronto",
  },
  {
    rank: 8,
    city: "Barcelona",
    country: "Spain",
    name: "Bicing",
    stations: 500,
    mapId: "bicing",
  },
  {
    rank: 9,
    city: "San Francisco",
    country: "United States",
    name: "Bay Wheels",
    stations: 500,
    mapId: "bay-wheels",
  },
  {
    rank: 10,
    city: "Boston",
    country: "United States",
    name: "Blue Bikes",
    stations: 450,
    mapId: "bluebikes",
  },
];

export default function CitiesChart() {
  const [hovered, setHovered] = useState<number | null>(null);
  const maxStations = TOP_NETWORKS[0].stations;

  return (
    <section className="bg-white flex flex-col items-center justify-center py-24 px-8">
      <div className="max-w-3xl w-full">
        <motion.p
          className="text-sm uppercase tracking-widest text-primary/40 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          GLOBAL REACH
        </motion.p>
        <motion.h2
          className="text-4xl md:text-6xl font-bold text-primary mb-8 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        >
          Cities Leading the Charge
        </motion.h2>
        <motion.p
          className="text-xl text-primary/60 mb-16 max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        >
          Some cities have embraced cycling at an extraordinary scale. Here are
          the ten largest bike-sharing networks in the world.
        </motion.p>

        <div className="space-y-4">
          {TOP_NETWORKS.map((network, i) => {
            const isHovered = hovered === network.rank;
            const barWidth = (network.stations / maxStations) * 100;

            return (
              <motion.div
                key={network.rank}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                onMouseEnter={() => setHovered(network.rank)}
                onMouseLeave={() => setHovered(null)}
              >
                <div className="flex items-start gap-4">
                  <span className="text-primary/25 font-bold w-6 text-right shrink-0 pt-1 tabular-nums">
                    {network.rank}
                  </span>

                  <div className="flex-1">
                    <div className="flex justify-between items-baseline mb-2">
                      <span className="text-primary text-lg">
                        {network.city}
                      </span>
                      <span
                        className={`text-sm tabular-nums transition-opacity duration-200 ${
                          isHovered ? "opacity-100" : "opacity-40"
                        }`}
                      >
                        {network.stations.toLocaleString()} stations
                      </span>
                    </div>

                    <div className="h-3 bg-orange-100 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-secondary rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${barWidth}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          ease: "easeOut",
                          delay: i * 0.1,
                        }}
                      />
                    </div>

                    <div
                      className={`overflow-hidden transition-all duration-200 ${
                        isHovered
                          ? "max-h-10 mt-2 opacity-100"
                          : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="flex items-center justify-between text-sm text-primary/60">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 shrink-0" />
                          {network.name} · {network.country}
                        </span>
                        <Link
                          href={`/map/networks/${network.mapId}`}
                          className="text-primary underline underline-offset-2 hover:opacity-70 transition-opacity"
                        >
                          View on map →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
