import type { Metadata } from "next";
import { AchievementsGrid } from "@/components/achievements-grid";
import { PageHeader } from "@/components/section";
import { getAchievements } from "@/lib/content";

export const metadata: Metadata = {
  title: "Achievements",
  description: "Competitions, hackathons, research and community work.",
  alternates: { canonical: "/achievements" },
};

export default async function AchievementsPage() {
  return (
    <>
      <PageHeader
        index="02"
        label="Achievements"
        title="Competitions & awards"
        intro="Hackathons, olympiad camps, research and community work. Open a card for what I did and what I learned."
      />
      <section aria-label="Achievements" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="border-t border-border pt-10">
          <AchievementsGrid items={await getAchievements()} />
        </div>
      </section>
    </>
  );
}
