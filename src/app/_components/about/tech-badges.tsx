"use client";

import { motion } from "framer-motion";
import { TechItem } from "./about-data";

export function TechBadges({ techs }: { techs: TechItem[] }) {
  return (
    <section>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-3xl md:text-4xl font-bold tracking-tighter mb-6"
      >
        Tech Stack
      </motion.h2>
      <div className="flex flex-wrap gap-3">
        {techs.map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <motion.span
              className="inline-flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border-2 border-black dark:border-white font-bold text-sm cursor-default"
              whileHover={{
                x: -2,
                y: -2,
                boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)",
              }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              style={{ boxShadow: "2px 2px 0px 0px rgba(0,0,0,1)" }}
            >
              <span
                className={`w-3 h-3 rounded-full border border-black ${tech.color}`}
              />
              {tech.name}
            </motion.span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
