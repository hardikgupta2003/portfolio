import { motion } from "framer-motion";

interface SectionHeadingProps {
  index: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeading({ index, title, subtitle, align = "left" }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className={`mb-10 md:mb-14 ${align === "center" ? "text-center" : ""}`}
    >
      <div
        className={`mono text-xs md:text-sm tracking-[0.2em] text-md-primary/80 mb-3 flex items-center gap-3 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="inline-block h-px w-8 bg-md-primary/60" />
        {index}
      </div>
      <h2 className="heading-font text-3xl md:text-5xl font-bold text-md-on-surface tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-md-on-surface-variant text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
