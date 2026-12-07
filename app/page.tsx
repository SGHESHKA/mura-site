import { Hero } from "@/components/hero/Hero";
import { Roots } from "@/components/home/Roots";
import { MuseumGallery } from "@/components/home/MuseumGallery";
import { YurtEntry } from "@/components/home/YurtEntry";
import { InstrumentSounds } from "@/components/sound/InstrumentSounds";
import { GamePreview, PeoplePreview } from "@/components/home/PeopleGamePreview";
import { FinalCta, GuidePreview, HistoryPreview, LearnPreview, WorkshopPreview } from "@/components/home/MoreSections";

export default function Home() {
  return (
    <>
      <Hero />
      <Roots />
      <MuseumGallery />
      <InstrumentSounds />
      <YurtEntry />
      <HistoryPreview />
      <PeoplePreview />
      <LearnPreview />
      <GamePreview />
      <WorkshopPreview />
      <GuidePreview />
      <FinalCta />
    </>
  );
}
