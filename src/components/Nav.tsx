import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Code2, Briefcase, FolderGit2, Trophy, Mail, Sparkles } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { AndroidMascot } from "./ui/AndroidMascot";

const NAV_ITEMS = [
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "contact", label: "Contact", icon: Mail },
];

const MOBILE_ITEMS = [
  { id: "hero", label: "Home", icon: Sparkles },
  { id: "experience", label: "Work", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "achievements", label: "Wins", icon: Trophy },
  { id: "contact", label: "Contact", icon: Mail },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Nav() {
  const [active, setActive] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["hero", ...NAV_ITEMS.map((i) => i.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop sticky top nav */}
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed inset-x-0 top-0 z-50 hidden md:block transition-all duration-300 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <nav
          className={`mx-auto flex max-w-5xl items-center justify-between rounded-full border px-6 py-2.5 transition-all duration-300 ${
            scrolled
              ? "border-md-outline-variant bg-md-surface-container/85 shadow-lg backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <button
            onClick={() => scrollToId("hero")}
            className="mono flex items-center gap-2 text-sm font-semibold text-md-on-surface"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-md-primary text-md-on-primary">
              <AndroidMascot size={15} />
            </span>
            <span>
              hardik<span className="text-md-primary">.gupta</span>
            </span>
          </button>

          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToId(item.id)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    active === item.id
                      ? "bg-md-primary-container text-md-on-primary-container"
                      : "text-md-on-surface-variant hover:text-md-on-surface"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <ThemeToggle />
        </nav>
      </motion.header>

      {/* Mobile top bar */}
      <header className="fixed inset-x-0 top-0 z-50 flex md:hidden items-center justify-between border-b border-md-outline-variant bg-md-surface/90 backdrop-blur-lg px-4 py-3">
        <span className="mono flex items-center gap-2 text-sm font-semibold text-md-on-surface">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-md-primary text-md-on-primary">
            <AndroidMascot size={15} />
          </span>
          <span>
            hardik<span className="text-md-primary">.gupta</span>
          </span>
        </span>
        <ThemeToggle />
      </header>

      {/* Mobile bottom nav, Material-style */}
      <nav className="fixed inset-x-0 bottom-0 z-50 flex md:hidden items-stretch justify-between border-t border-md-outline-variant bg-md-surface-container/95 backdrop-blur-lg px-1 pb-[env(safe-area-inset-bottom)]">
        {MOBILE_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollToId(item.id)}
              className="relative flex flex-1 flex-col items-center gap-1 py-2.5"
            >
              <span
                className={`flex h-8 w-12 items-center justify-center rounded-full transition-colors duration-300 ${
                  isActive ? "bg-md-primary-container" : ""
                }`}
              >
                <Icon
                  size={18}
                  className={isActive ? "text-md-on-primary-container" : "text-md-on-surface-variant"}
                />
              </span>
              <span
                className={`text-[11px] font-medium transition-colors ${
                  isActive ? "text-md-on-surface" : "text-md-on-surface-variant"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
