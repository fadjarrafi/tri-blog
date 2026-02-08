import Link from "next/link";
import Container from "@/app/_components/container";

export function Footer() {
  return (
    <footer className="border-t-2 border-black dark:border-white bg-white dark:bg-slate-900">
      <Container>
        <div className="py-12 flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="text-2xl font-bold tracking-tighter"
            >
              DIYPROJECTLABS
            </Link>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400 max-w-xs">
              A blog about DevOps, cloud infrastructure, and modern web
              development.
            </p>
          </div>

          {/* Nav Links */}
          <div className="flex gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wide">
                Pages
              </span>
              <Link
                href="/"
                className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
              >
                Home
              </Link>
              <Link
                href="/posts"
                className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
              >
                Articles
              </Link>
              <Link
                href="/about"
                className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
              >
                About
              </Link>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold uppercase tracking-wide">
                Connect
              </span>
              <a
                href="https://github.com/diyprojectlabs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/diyprojectlabs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="mailto:hello@diyprojectlabs.com"
                className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t-2 border-black dark:border-white py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-neutral-600 dark:text-neutral-400">
            &copy; {new Date().getFullYear()} DIYPROJECTLABS. All rights
            reserved.
          </p>
          <p className="text-xs text-neutral-600 dark:text-neutral-400">
            Built with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
