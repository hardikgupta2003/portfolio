import { profile } from "../data/resumeData";

export function Footer() {
  return (
    <footer className="border-t border-md-outline-variant px-6 py-8 pb-24 md:pb-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-center text-xs text-md-on-surface-variant sm:flex-row sm:text-left">
        <p className="mono">
          © {new Date().getFullYear()} {profile.name} · Built with React, TypeScript &amp;
          Framer Motion
        </p>
        <p>Designed after Material 3 &amp; Jetpack Compose.</p>
      </div>
    </footer>
  );
}
