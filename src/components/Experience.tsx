import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { Chip } from "./ui/Chip";
import { experience } from "../data/resumeData";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading
        index="03 · Experience"
        title="Where I've built things"
        subtitle="Two roles, one thread: modern Android architecture and the tooling that makes teams faster."
      />

      <div className="relative">
        <div className="absolute left-[15px] top-2 bottom-2 hidden w-px bg-md-outline-variant sm:block" />

        <div className="space-y-10">
          {experience.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="relative pl-0 sm:pl-12"
            >
              <div className="absolute left-0 top-1 hidden h-8 w-8 items-center justify-center rounded-full border-2 border-md-primary bg-md-surface-container-low sm:flex">
                <Briefcase size={13} className="text-md-primary" />
              </div>

              <div className="rounded-3xl border border-md-outline-variant bg-md-surface-container-low p-6 md:p-8">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="heading-font text-xl font-bold text-md-on-surface md:text-2xl">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-md-primary font-medium">{job.company}</p>
                  </div>
                  <div className="text-right">
                    <p className="mono text-sm text-md-on-surface-variant">{job.period}</p>
                    <p className="text-xs text-md-on-surface-variant">{job.location}</p>
                  </div>
                </div>

                {job.current && (
                  <span className="mono mt-3 inline-flex items-center gap-1.5 rounded-full bg-md-primary-container/50 px-2.5 py-1 text-[11px] text-md-on-primary-container">
                    <span className="h-1.5 w-1.5 rounded-full bg-md-primary" />
                    current
                  </span>
                )}

                <ul className="mt-5 space-y-2.5">
                  {job.highlights.map((h, idx) => (
                    <li key={idx} className="flex gap-3 text-sm md:text-base leading-relaxed text-md-on-surface-variant">
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-md-primary/60" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <Chip key={tag} className="text-xs py-1 px-3">
                      {tag}
                    </Chip>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
