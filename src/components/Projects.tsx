import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { GithubIcon } from "./ui/BrandIcons";
import { SectionHeading } from "./ui/SectionHeading";
import { Card } from "./ui/Card";
import { Chip } from "./ui/Chip";
import { projects } from "../data/resumeData";

type ProjectItem = (typeof projects)[number];

export function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading
        index="04 · Projects"
        title="Things I've shipped"
        subtitle="A mix of production work, cross-platform experiments, and things built for fun."
      />

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {projects.map((project, i) => (
          <Card key={project.id} delay={(i % 2) * 0.08} onClick={() => setSelected(project)}>
            <div className="flex items-start justify-between">
              <h3 className="heading-font text-xl font-bold text-md-on-surface">{project.name}</h3>
              <ExternalLink
                size={16}
                className="mt-1 text-md-on-surface-variant transition-colors group-hover:text-md-primary"
              />
            </div>
            <p className="mt-2 text-sm font-medium text-md-primary">{project.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-md-on-surface-variant line-clamp-3">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <Chip key={s} className="text-xs py-1 px-2.5">
                  {s}
                </Chip>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}

function ProjectModal({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 16 }}
        transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-md-outline-variant bg-md-surface-container p-7 shadow-2xl"
      >
        <button
          onClick={onClose}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-md-outline-variant text-md-on-surface-variant hover:text-md-on-surface"
          aria-label="Close"
        >
          <X size={16} />
        </button>

        <h3 className="heading-font pr-10 text-2xl font-bold text-md-on-surface">{project.name}</h3>
        <p className="mt-1.5 font-medium text-md-primary">{project.tagline}</p>

        <p className="mt-5 leading-relaxed text-md-on-surface-variant">{project.description}</p>

        {project.highlights.length > 0 && (
          <ul className="mt-5 space-y-2.5">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-md-on-surface-variant">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-md-primary/60" />
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>

        {project.links.github && (
          <a
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-md-primary px-5 py-2.5 text-sm font-semibold text-md-on-primary transition-transform hover:scale-[1.02]"
          >
            <GithubIcon size={16} />
            View on GitHub
          </a>
        )}
      </motion.div>
    </motion.div>
  );
}
