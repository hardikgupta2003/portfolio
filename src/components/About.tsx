import { motion } from "framer-motion";
import { MapPin, GraduationCap } from "lucide-react";
import { SectionHeading } from "./ui/SectionHeading";
import { profile, education } from "../data/resumeData";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading index="01 · About" title="A bit about me" />

      <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
        <div className="md:col-span-2 space-y-5">
          {profile.about.map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-base md:text-lg leading-relaxed text-md-on-surface-variant"
            >
              {para}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4"
        >
          <div className="rounded-2xl border border-md-outline-variant bg-md-surface-container-low p-5">
            <div className="flex items-center gap-2 text-sm text-md-on-surface-variant">
              <MapPin size={15} className="text-md-primary" />
              Based in
            </div>
            <p className="mt-1 font-medium text-md-on-surface">{profile.location}</p>
          </div>

          <div className="rounded-2xl border border-md-outline-variant bg-md-surface-container-low p-5">
            <div className="flex items-center gap-2 text-sm text-md-on-surface-variant">
              <GraduationCap size={15} className="text-md-primary" />
              Education
            </div>
            <p className="mt-1 font-medium text-md-on-surface">{education.degree}</p>
            <p className="mt-0.5 text-sm text-md-on-surface-variant">
              {education.school} &middot; {education.period}
            </p>
            <p className="mt-0.5 text-sm text-md-on-surface-variant">CGPA: {education.cgpa}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
