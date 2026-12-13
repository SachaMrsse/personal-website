import { companies } from "@content/companies";
import { funds } from "@content/funds";
import { likes } from "@content/likes";
import type { Metadata } from "next";
import { LikesExplorer } from "@/components/likes-explorer";
import { SectionPage } from "@/components/section-page";

export const metadata: Metadata = { title: "What I like", description: "Venture capital, chess, poker, travel and learning: what I like outside the CV, and why.", alternates: { canonical: "/likes" } };

export default function LikesPage() {
  return (
    <SectionPage
      path="/likes"
      intro={{
        en: "What I like outside the CV, and why: where I'm heading, what I'm learning, what shaped me. Pick a topic.",
        fr: "Ce que j'aime en dehors du CV, et pourquoi : où je vais, ce que j'apprends, ce qui m'a construit. Choisissez un sujet.",
        zh: "简历之外我喜欢的东西，以及原因：我要去哪里、正在学什么、是什么塑造了我。选一个主题看看吧。",
      }}
    >
      <LikesExplorer likes={likes} funds={funds} companies={companies} />
    </SectionPage>
  );
}
