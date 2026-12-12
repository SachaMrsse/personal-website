import { companies } from "@content/companies";
import { funds } from "@content/funds";
import { likes } from "@content/likes";
import type { Metadata } from "next";
import { LikesExplorer } from "@/components/likes-explorer";
import { SectionPage } from "@/components/section-page";

export const metadata: Metadata = { title: "What I like" };

export default function LikesPage() {
  return (
    <SectionPage
      path="/likes"
      intro={{
        en: "What I like outside the CV, and why: where I'm heading, what I'm learning, what shaped me. Pick a topic.",
        fr: "Ce que j'aime en dehors du CV, et pourquoi : où je vais, ce que j'apprends, ce qui m'a construit. Choisissez un sujet.",
      }}
    >
      <LikesExplorer likes={likes} funds={funds} companies={companies} />
    </SectionPage>
  );
}
