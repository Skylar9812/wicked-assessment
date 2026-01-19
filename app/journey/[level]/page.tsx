import LevelPage from "@/components/LevelPage";
import { LEVELS } from "@/content/levels";
import { notFound } from "next/navigation";

export default async function JourneyLevelPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;

  const data = LEVELS[level];
  if (!data) return notFound();

  const nextLevel = String(data.level + 1);
  const nextHref = LEVELS[nextLevel] ? `/journey/${nextLevel}` : "/journey/complete";

  return (
    <LevelPage
      level={data.level}
      title={data.title}
      scenario={data.scenario}
      choices={data.choices}
      nextHref={nextHref}
      takeaway={data.takeaway}
      researchSnapshots={data.researchSnapshots}
      tryTomorrow={data.tryTomorrow}
    />
  );
}
