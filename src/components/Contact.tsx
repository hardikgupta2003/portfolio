import { motion } from "framer-motion";
import { Mail, Phone, Code2, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { SectionHeading } from "./ui/SectionHeading";
import { profile } from "../data/resumeData";

const CONTACT_LINKS = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, "")}`, icon: Phone },
  { label: "GitHub", value: "hardikgupta2003", href: profile.links.github, icon: GithubIcon },
  { label: "LinkedIn", value: "hardikgupta2003", href: profile.links.linkedin, icon: LinkedinIcon },
  { label: "LeetCode", value: "hardikgupta2003", href: profile.links.leetcode, icon: Code2 },
];

export function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="absolute inset-x-0 top-1/2 -z-10 h-72 -translate-y-1/2 bg-md-primary/10 blur-[100px]" />

      <SectionHeading index="06 · Contact" title="Let's build something great" align="center" />

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-xl text-center text-md-on-surface-variant"
      >
        Have an Android problem worth solving, or just want to talk architecture, Compose, or
        Kotlin Multiplatform? My inbox is open.
      </motion.p>

      <div className="mx-auto mt-10 flex flex-wrap items-center justify-center gap-3">
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-md-primary px-7 py-3.5 text-sm font-semibold text-md-on-primary shadow-lg shadow-md-primary/20 transition-transform hover:scale-[1.03]"
        >
          <Mail size={16} />
          Say hello
        </a>
        <a
          href={profile.resumeFile}
          download
          className="inline-flex items-center gap-2 rounded-full border border-md-outline-variant px-7 py-3.5 text-sm font-semibold text-md-on-surface transition-colors hover:border-md-primary/50 hover:text-md-primary"
        >
          <Download size={16} />
          Download Resume
        </a>
      </div>

      <div className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-2">
        {CONTACT_LINKS.map((link, i) => {
          const Icon = link.icon;
          return (
            <motion.a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-center gap-3 rounded-2xl border border-md-outline-variant bg-md-surface-container-low p-4 transition-colors hover:border-md-primary/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-md-primary-container/50 text-md-primary">
                <Icon size={16} />
              </span>
              <div>
                <p className="text-xs text-md-on-surface-variant">{link.label}</p>
                <p className="mono text-sm font-medium text-md-on-surface">{link.value}</p>
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
