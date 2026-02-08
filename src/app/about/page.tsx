import Container from "@/app/_components/container";
import Header from "@/app/_components/header";
import { ProfileSidebar } from "@/app/_components/about/profile-sidebar";
import { TechBadges } from "@/app/_components/about/tech-badges";
import { ContributionCalendar } from "@/app/_components/about/contribution-calendar";
import {
  PROFILE_DATA,
  TECH_STACK,
  CREDLY_BADGES,
  GITHUB_USERNAME,
  GITHUB_YEAR,
} from "@/app/_components/about/about-data";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | DIYPROJECTLABS",
  description: "Learn more about the developer behind DIYPROJECTLABS",
};

export default function AboutPage() {
  return (
    <main>
      <Container>
        <Header />
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 pb-32">
          <aside className="w-full lg:w-80 flex-shrink-0">
            <ProfileSidebar profile={PROFILE_DATA} badges={CREDLY_BADGES} />
          </aside>
          <div className="flex-1 min-w-0">
            <div
              className="mb-8 p-6 bg-white dark:bg-slate-800 border-2 border-black dark:border-white"
              style={{ boxShadow: "4px 4px 0px 0px rgba(0,0,0,1)" }}
            >
              <h2 className="text-2xl font-bold tracking-tighter mb-3">
                Hi There!
              </h2>
              <p className="text-neutral-700 dark:text-neutral-300 text-lg leading-relaxed">
                {PROFILE_DATA.bio}
              </p>
            </div>
            <TechBadges techs={TECH_STACK} />
            <ContributionCalendar
              username={GITHUB_USERNAME}
              year={GITHUB_YEAR}
            />
          </div>
        </div>
      </Container>
    </main>
  );
}
