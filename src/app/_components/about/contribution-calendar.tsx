"use client";

import { motion } from "framer-motion";
import { GitHubCalendar } from "react-github-calendar";

export function ContributionCalendar({
  username,
  year,
}: {
  username: string;
  year: number;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="mt-10"
    >
      <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-4">
        Activity
      </h2>

      <div
        className="p-4 sm:p-6 bg-white dark:bg-slate-800 border-2 border-black dark:border-white overflow-x-auto"
        style={{ boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)" }}
      >
        <GitHubCalendar
          username={username}
          year={year}
          blockSize={14}
          blockMargin={3}
          fontSize={12}
          theme={{
            light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
            dark: ["#334155", "#064e3b", "#059669", "#10b981", "#34d399"],
          }}
        />
      </div>
    </motion.section>
  );
}
