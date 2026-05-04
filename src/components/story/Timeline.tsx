"use client";

import { motion } from "framer-motion";
import BikeHistoryTimeline from "./BikeHistoryTimeline";

export default function Timeline() {
  return (
    <section className="text-primary">
      <div className="flex flex-col justify-center pt-32 px-8">
        <div className="max-w-3xl mx-auto w-full">
          <motion.p
            className="text-4xl md:text-6xl font-bold leading-snug mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Sixty years in the making.
          </motion.p>
          <motion.p
            className="text-lg text-primary/60 leading-relaxed max-w-2xl mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          >
            Bike-sharing has been tried and failed for decades. It took 60 years
            of iteration — and one catalytic moment — to make it stick. Click
            any milestone to learn more.
          </motion.p>

          <BikeHistoryTimeline />
        </div>
      </div>
    </section>
  );
}
