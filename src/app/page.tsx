import { CareerChart } from "@/components/career-chart";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Intro } from "@/components/intro";
import { SectionHead } from "@/components/section-head";
import { SectionIndex } from "@/components/section-index";
import { hasStory, Story } from "@/components/story";
import { T } from "@/components/t";
import { TopBar } from "@/components/top-bar";

// Section letters (A, B, C) follow the sections actually shown: the story hides until it is written.
const [career, explore] = hasStory ? ["B", "C"] : ["A", "B"];

export default function Home() {
  return (
    <>
      <Intro />
      <TopBar />
      <main>
        <Hero />
        <Story />
        <section aria-label="Career timeline" className="border-b border-line">
          <SectionHead n={career} label={<T en="Career, as data" fr="Le parcours, en données" />} note="2022 → 2027" />
          <div className="frame gutter py-12">
            <CareerChart />
          </div>
        </section>
        <SectionIndex n={explore} />
      </main>
      <Footer />
    </>
  );
}
