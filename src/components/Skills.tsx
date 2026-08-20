import { motion } from "framer-motion";
import { SectionHeading } from "./ui/SectionHeading";
import { Chip } from "./ui/Chip";
import { skills } from "../data/resumeData";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading
        index="02 · Skills"
        title="Tools of the trade"
        subtitle="What I reach for when building modern Android apps, end to end."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {skills.map((group, i) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
            className="rounded-3xl border border-md-outline-variant bg-md-surface-container-low p-6"
          >
            <h3 className="mono mb-4 text-xs font-semibold uppercase tracking-widest text-md-primary">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Chip key={item}>{item}</Chip>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
