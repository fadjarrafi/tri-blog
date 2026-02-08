import Link from "next/link";
import { ThemeSwitcher } from "./theme-switcher";

export function Intro() {
  return (
    <nav className="flex items-center justify-between py-6">
      <Link
        href="/"
        className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight"
      >
        DIYPROJECTLABS
      </Link>
      <div className="flex items-center gap-6">
        <Link
          href="/posts"
          className="text-xs font-medium tracking-wide uppercase hover:opacity-70 transition-opacity"
        >
          ARTICLE
        </Link>
        <Link
          href="/about"
          className="text-xs font-medium tracking-wide uppercase hover:opacity-70 transition-opacity"
        >
          ABOUT ME
        </Link>
        <ThemeSwitcher />
      </div>
    </nav>
  );
}
