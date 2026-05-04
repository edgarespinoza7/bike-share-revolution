"use client";

import GrowthChart from "./GrowthChart";
import { motion } from "framer-motion";

export default function Growth() {
  return (
    <section>
      <div className="flex flex-col justify-center pt-24 px-8">
        <div className="max-w-3xl mx-auto w-full">
          <motion.p
            className="text-4xl md:text-6xl font-bold leading-snug mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Then came the explosion.
          </motion.p>
          <motion.p
            className="text-lg text-primary/60 leading-relaxed max-w-2xl mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            Since Vélib&apos; launched in 2007, the global landscape has
            transformed. The number of systems exploded from just 8 to over
            2,000 in sixteen years. Much of this growth was driven by the{" "}
            <span className="text-primary font-medium">
              Dockless Revolution
            </span>
            .
          </motion.p>
          <motion.p
            className="text-lg text-primary/60 leading-relaxed max-w-2xl mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          >
            In 2017, the model shifted from fixed stations to GPS-tracked
            bikes that can be left anywhere. Without the need for heavy
            infrastructure, bike-sharing became cheaper to deploy and spread to
            hundreds of cities almost overnight.
          </motion.p>
        </div>

        <div className="max-w-6xl mx-auto w-full">
          <GrowthChart />

          <p className="mt-4 text-primary/30 text-xs text-right">
            Source: Meddin Bike-sharing World Map · Wikipedia
          </p>
        </div>
      </div>
    </section>
  );
}
