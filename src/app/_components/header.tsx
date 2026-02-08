import Link from "next/link";
import { ThemeSwitcher } from "./theme-switcher";

const Header = () => {
  return (
    <nav className="flex items-center justify-between py-16">
      <Link
        href="/"
        className="text-5xl md:text-3xl font-bold tracking-tighter leading-tight"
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
};

export default Header;
