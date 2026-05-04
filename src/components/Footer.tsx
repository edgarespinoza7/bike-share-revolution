"use client";

import { motion } from "framer-motion";
import { Heart, Github, Linkedin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-16 px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-12 mb-12">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2"
            >
              <div className="h-8 w-8 bg-white/10 rounded-lg flex items-center justify-center">
                <div className="h-4 w-4 bg-orange-300 rounded-sm animate-pulse" />
              </div>
              <span className="text-2xl font-bold tracking-tighter">
                The Bike Share Revolution
              </span>
            </motion.div>
            <p className="text-primary-foreground/60 max-w-sm leading-relaxed">
              A data story built to complete the second challenge of the RTVE
              data visualization course. Exploring the global impact of
              micro-mobility and the urban revolution.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold opacity-40">
              Contact me
            </span>
            <div className="flex gap-4">
              <motion.a
                href="https://github.com/edgarespinoza7"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4, backgroundColor: "rgba(255,255,255,0.1)" }}
                className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center transition-colors group"
              >
                <Github className="h-5 w-5 opacity-60 group-hover:opacity-100 transition-opacity" />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/edgarespinozadev/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -4, backgroundColor: "rgba(255,255,255,0.1)" }}
                className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center transition-colors group"
              >
                <Linkedin className="h-5 w-5 opacity-60 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-sm text-primary-foreground/40">
            <span>&copy; {currentYear} Edgar Espinoza</span>
            <span className="opacity-20">•</span>
            <span className="flex items-center gap-1.5">
              Made with{" "}
              <Heart className="h-3 w-3 text-orange-300 fill-orange-300" /> in
              Valencia
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
