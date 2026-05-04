"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Network } from "@/lib/types";
import { MapPin } from "lucide-react";

// Lazy load the Map component to improve initial page performance
const Map = dynamic(() => import("@/components/map/Map"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full bg-slate-900 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-white/10 border-t-orange-300"></div>
        <p className="text-white/20 text-xs uppercase tracking-widest">
          Initializing Map...
        </p>
      </div>
    </div>
  ),
});

export default function ExplorerSection({ networks }: { networks: Network[] }) {
  return (
    <>
      {/* Intro Section */}
      <section className="py-24 px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-7xl mx-auto flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-3 text-primary mb-6">
            <MapPin className="h-5 w-5" />
            <span className="text-sm uppercase tracking-widest font-medium">
              Interactive Explorer
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-primary mb-8 tracking-tight">
            The Global Network
          </h2>
          <p className="text-xl text-primary/50 max-w-3xl leading-relaxed">
            The revolution is worldwide. Explore real-time station data across
            thousands of cities. Browse the global map below to see what is
            happening around the world.
          </p>
        </motion.div>
      </section>

      {/* Full Exploration Section */}
      <section className="h-screen w-full relative border-t border-accent/20 overflow-hidden">
        <div className="w-full h-full relative">
          <Map networks={networks} />
        </div>
      </section>
    </>
  );
}
