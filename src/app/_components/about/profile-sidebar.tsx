"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ProfileData, CredlyBadge } from "./about-data";

function GithubIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

const socialLinks = [
  { key: "github", label: "GitHub", icon: <GithubIcon /> },
  { key: "linkedin", label: "LinkedIn", icon: <LinkedInIcon /> },
  { key: "email", label: "Email", icon: <EmailIcon /> },
] as const;

export function ProfileSidebar({
  profile,
  badges,
}: {
  profile: ProfileData;
  badges: CredlyBadge[];
}) {
  return (
    <div>
      {/* Avatar */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-6"
      >
        <div
          className="relative w-full aspect-square border-2 border-black dark:border-white overflow-hidden rounded-full"
          style={{ boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)" }}
        >
          <Image
            src={profile.avatar}
            alt={profile.name}
            fill
            className="object-cover"
            priority
          />
        </div>
      </motion.div>

      {/* Name & Username */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        <h1 className="text-2xl font-bold tracking-tighter">{profile.name}</h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-400">
          @{profile.username}
        </p>
      </motion.div>

      {/* Credly Badges */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="mt-4 flex flex-wrap gap-2"
      >
        {badges.map((badge) => (
          <a
            key={badge.name}
            href={badge.badgeUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={badge.name}
          >
            <Image
              src={badge.imageUrl}
              alt={badge.name}
              width={64}
              height={64}
              className="hover:scale-110 transition-transform"
            />
          </a>
        ))}
      </motion.div>

      {/* Available for Hire Badge */}
      {profile.availableForHire && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="mt-4"
        >
          <span
            className="inline-block px-3 py-1 text-sm font-bold bg-green-400 text-black border-2 border-black"
            style={{ boxShadow: "2px 2px 0px 0px rgba(0,0,0,1)" }}
          >
            AVAILABLE FOR HIRE
          </span>
        </motion.div>
      )}

      {/* Location */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="mt-4 flex items-center gap-2 text-neutral-600 dark:text-neutral-400"
      >
        <MapPinIcon />
        <span className="text-sm font-medium">{profile.location}</span>
      </motion.div>

      {/* Social Links */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.35 }}
        className="mt-6 flex flex-col gap-3"
      >
        {socialLinks.map((link) => {
          const href =
            profile.socials[link.key as keyof typeof profile.socials];
          return (
            <motion.a
              key={link.key}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-800 border-2 border-black dark:border-white font-bold text-sm"
              whileHover={{
                x: -3,
                y: -3,
                boxShadow: "6px 6px 0px 0px rgba(0,0,0,1)",
              }}
              whileTap={{
                x: 0,
                y: 0,
                boxShadow: "0px 0px 0px 0px rgba(0,0,0,1)",
              }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              style={{ boxShadow: "3px 3px 0px 0px rgba(0,0,0,1)" }}
            >
              {link.icon}
              {link.label}
            </motion.a>
          );
        })}
      </motion.div>
    </div>
  );
}
