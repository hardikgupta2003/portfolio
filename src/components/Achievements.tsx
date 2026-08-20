import { motion } from "framer-motion";
import { Trophy, Medal, Target } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { achievements } from "../data/resumeData";
import { AnimatedCounter } from "./ui/AnimatedCounter";

const ICONS = [Trophy, Medal, Target];

export function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading index="05 · Achievements" title="Wins along the way" />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {achievements.map((a, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-3xl border border-md-outline-variant bg-md-surface-container-low p-6"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-md-primary-container/50 text-md-primary">
                <Icon size={20} />
              </span>
              <h3 className="heading-font mt-4 text-lg font-bold text-md-on-surface">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-md-on-surface-variant">
                {a.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-10 grid grid-cols-3 gap-4 rounded-3xl border border-md-outline-variant bg-md-surface-container-low p-6 text-center sm:p-8">
        <Stat value={450} suffix="+" label="DSA problems solved" />
        <Stat value={1500} suffix="+" label="LeetCode contest rating" />
        <Stat value={2} label="Hackathon podiums" />
      </div>
    </section>
  );
}

function Stat({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  return (
    <div>
      <div className="heading-font text-3xl font-extrabold text-md-primary md:text-4xl">
        <AnimatedCounter value={value} suffix={suffix} />
      </div>
      <p className="mt-1 text-xs text-md-on-surface-variant md:text-sm">{label}</p>
    </div>
  );
}
