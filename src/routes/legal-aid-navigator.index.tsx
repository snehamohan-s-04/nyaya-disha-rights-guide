import { createFileRoute } from "@tanstack/react-router";
import { NavigatorSituationCard } from "@/components/navigator-situation-card";
import { navigatorCopy, navigatorSituations } from "@/data/legal-aid-navigator";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/legal-aid-navigator/")({
  head: () => ({
    meta: [
      { title: "Combined Legal Aid Navigator | NyayaDisha" },
      {
        name: "description",
        content: "Choose a real-life legal situation and follow a bilingual visual action map covering rights, actions, legal aid, documents and official support.",
      },
      { property: "og:title", content: "Combined Legal Aid Navigator | NyayaDisha" },
      {
        property: "og:description",
        content: "Choose a real-life legal situation and follow a bilingual visual action map covering rights, actions, legal aid, documents and official support.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LegalAidNavigatorPage,
});

function LegalAidNavigatorPage() {
  const { bi } = useLanguage();

  return (
    <>
      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
          <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">{bi(navigatorCopy.eyebrow)}</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{bi(navigatorCopy.title)}</h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">{bi(navigatorCopy.intro)}</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-primary sm:text-3xl">{bi(navigatorCopy.chooseTitle)}</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">{bi(navigatorCopy.chooseIntro)}</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {navigatorSituations.map((situation) => (
            <NavigatorSituationCard key={situation.id} situation={situation} />
          ))}
        </div>
      </section>
    </>
  );
}
