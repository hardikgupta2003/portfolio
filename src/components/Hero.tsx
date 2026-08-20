import { motion } from "framer-motion";
import { Download, ArrowDown, Wifi, BatteryFull, SignalHigh } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { AndroidMascot } from "./ui/AndroidMascot";
import { profile } from "../data/resumeData";

const CODE_LINES = [
  { indent: 0, text: "@Composable" },
  { indent: 0, text: "fun HardikProfile() {" },
  { indent: 1, text: "MaterialTheme(colorScheme = AndroidGreen) {" },
  { indent: 2, text: "Column(Modifier.fillMaxSize()) {" },
  { indent: 3, text: 'Role("Android Engineer")' },
  { indent: 3, text: "ShipsWith(Compose, KMP, Coroutines)" },
  { indent: 2, text: "}" },
  { indent: 1, text: "}" },
  { indent: 0, text: "}" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20 md:pt-32"
    >
      <div className="grid-bg absolute inset-0 -z-10" />
      <div className="absolute -top-40 right-0 -z-10 h-[32rem] w-[32rem] rounded-full bg-md-primary/20 blur-[120px]" />
      <div className="absolute bottom-0 left-0 -z-10 h-96 w-96 rounded-full bg-md-secondary/10 blur-[100px]" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        {/* Left: copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <div className="mono mb-5 inline-flex items-center gap-2 rounded-full border border-md-primary/30 bg-md-primary-container/30 px-3.5 py-1.5 text-xs text-md-on-primary-container">
            <span className="relative flex h-2 w-2">
              <span className="absolute h-full w-full animate-pulse-glow rounded-full bg-md-primary" />
            </span>
            open to interesting Android problems
          </div>

          <h1 className="heading-font text-4xl font-extrabold leading-[1.08] tracking-tight text-md-on-surface sm:text-5xl md:text-6xl">
            Hi, I'm {profile.name.split(" ")[0]}.
            <br />
            <span className="text-gradient">Android Engineer</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-md-on-surface-variant">
            I build fast, well-architected Android apps at{" "}
            <span className="text-md-on-surface font-medium">Cricbuzz</span> — Jetpack Compose,
            Kotlin Multiplatform, and the debug tooling that keeps teams shipping with confidence.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={profile.resumeFile}
              download
              className="group inline-flex items-center gap-2 rounded-full bg-md-primary px-6 py-3 text-sm font-semibold text-md-on-primary shadow-lg shadow-md-primary/20 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
            >
              <Download size={16} className="transition-transform group-hover:-translate-y-0.5" />
              Download Resume
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 rounded-full border border-md-outline-variant px-6 py-3 text-sm font-semibold text-md-on-surface transition-colors hover:border-md-primary/50 hover:text-md-primary"
            >
              Let's talk
            </a>

            <div className="ml-1 flex items-center gap-2">
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-md-outline-variant text-md-on-surface-variant transition-colors hover:border-md-primary/50 hover:text-md-primary"
                aria-label="GitHub"
              >
                <GithubIcon size={18} />
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-md-outline-variant text-md-on-surface-variant transition-colors hover:border-md-primary/50 hover:text-md-primary"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-2 text-xs text-md-on-surface-variant">
            <ArrowDown size={14} className="animate-bounce" />
            scroll to explore
          </div>
        </motion.div>

        {/* Right: Pixel phone mockup + floating Compose code panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
          className="relative mx-auto flex h-[560px] w-full max-w-sm items-center justify-center lg:h-[600px]"
        >
          {/* Floating code panel */}
          <motion.div
            className="absolute -left-4 top-6 z-0 hidden w-64 rounded-2xl border border-md-outline-variant bg-md-surface-container-high/95 p-4 shadow-2xl backdrop-blur sm:block lg:-left-10"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="mb-3 flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="mono ml-2 text-[10px] text-md-on-surface-variant">Profile.kt</span>
            </div>
            <div className="mono space-y-1 text-[11px] leading-relaxed">
              {CODE_LINES.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.12, duration: 0.35 }}
                  style={{ paddingLeft: `${line.indent * 12}px` }}
                  className="whitespace-pre text-md-on-surface-variant"
                >
                  <CodeLine text={line.text} />
                </motion.div>
              ))}
              <span className="mono inline-block h-3 w-1.5 animate-blink bg-md-primary" />
            </div>
          </motion.div>

          {/* Floating Android mascot badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -10, 0] }}
            transition={{
              opacity: { delay: 1.1, duration: 0.5 },
              scale: { delay: 1.1, duration: 0.5, ease: "backOut" },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.6 },
            }}
            className="absolute -right-3 -top-4 z-20 flex h-14 w-14 items-center justify-center rounded-2xl border border-md-primary/30 bg-md-surface-container-high text-md-primary shadow-xl sm:-right-6"
          >
            <AndroidMascot size={30} />
          </motion.div>

          {/* Phone frame */}
          <motion.div
            className="relative z-10 h-[540px] w-[270px] rounded-[2.75rem] border-[6px] border-md-surface-container-highest bg-md-surface-container-high p-2 shadow-2xl"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-gradient-to-b from-md-surface-dim to-md-surface">
              {/* punch hole camera */}
              <div className="absolute left-1/2 top-2.5 z-20 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-black/70" />

              {/* status bar */}
              <div className="relative z-10 flex items-center justify-between px-5 pt-4 text-[10px] font-medium text-md-on-surface">
                <span className="mono">9:41</span>
                <div className="flex items-center gap-1.5">
                  <SignalHigh size={12} />
                  <Wifi size={12} />
                  <BatteryFull size={13} />
                </div>
              </div>

              {/* app top bar */}
              <div className="relative z-10 mt-4 flex items-center gap-2 px-5">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-md-primary text-[11px] font-bold text-md-on-primary">
                  H
                </div>
                <div className="mono text-xs font-semibold text-md-on-surface">
                  MyApp <span className="text-md-on-surface-variant">/ compose</span>
                </div>
              </div>

              {/* content cards */}
              <div className="relative z-10 mt-5 space-y-3 px-4">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 + i * 0.15, duration: 0.4 }}
                    className="rounded-2xl border border-md-outline-variant bg-md-surface-container/80 p-3"
                  >
                    <div className="h-2.5 w-2/3 rounded-full bg-md-on-surface-variant/25" />
                    <div className="mt-2 h-2 w-4/5 rounded-full bg-md-on-surface-variant/15" />
                    <div className="mt-3 flex gap-2">
                      <span className="h-5 w-14 rounded-full bg-md-primary-container/60" />
                      <span className="h-5 w-10 rounded-full bg-md-outline-variant/60" />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* FAB */}
              <motion.div
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, duration: 0.4, ease: "backOut" }}
                className="absolute bottom-20 right-5 z-20 flex h-12 w-12 items-center justify-center rounded-2xl bg-md-primary text-md-on-primary shadow-lg"
              >
                <span className="text-xl leading-none">+</span>
              </motion.div>

              {/* bottom nav */}
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-around border-t border-md-outline-variant bg-md-surface-container/90 py-3">
                {[true, false, false, false].map((active, i) => (
                  <span
                    key={i}
                    className={`h-2 w-2 rounded-full ${active ? "bg-md-primary" : "bg-md-on-surface-variant/30"}`}
                  />
                ))}
              </div>

              {/* scan line accent */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-30">
                <div className="animate-scan h-24 w-full bg-gradient-to-b from-transparent via-md-primary/20 to-transparent" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function CodeLine({ text }: { text: string }) {
  const keywords = ["fun", "@Composable", "MaterialTheme", "Column", "Modifier"];
  const parts = text.split(/(\s+)/);
  return (
    <>
      {parts.map((part, i) => {
        const isKeyword = keywords.includes(part);
        const isString = /^".*"$/.test(part);
        return (
          <span
            key={i}
            className={isKeyword ? "text-md-primary" : isString ? "text-[#f2b880]" : undefined}
          >
            {part}
          </span>
        );
      })}
    </>
  );
}
