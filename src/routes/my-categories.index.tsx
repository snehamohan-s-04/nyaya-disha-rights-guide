import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TopicIcon } from "@/components/topic-icon";
import { citizenCategories } from "@/data/citizen-categories";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/my-categories/")({
  head: () => ({
    meta: [
      { title: "My Categories | NyayaDisha" },
      {
        name: "description",
        content: "Explore bilingual legal guides organized by citizen category on NyayaDisha.",
      },
      { property: "og:title", content: "My Categories | NyayaDisha" },
      {
        property: "og:description",
        content: "Explore bilingual legal guides organized by citizen category on NyayaDisha.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MyCategoriesPage,
});

function MyCategoriesPage() {
  const { t, bi } = useLanguage();

  return (
    <>
      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
          <h1 className="text-4xl font-bold">{t("categories.title")}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">
            {t("categories.intro")}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-6">
          <h2 className="font-display text-2xl font-bold">{t("categories.choose")}</h2>
          <p className="mt-1 text-muted-foreground">{t("categories.chooseIntro")}</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {citizenCategories.map((category) => (
            <Button
              key={category.id}
              asChild
              variant="outline"
              className="h-full min-h-52 w-full flex-col items-start justify-between whitespace-normal rounded-lg p-5 text-left shadow-none transition-colors hover:border-primary/50 hover:bg-secondary/60 bg-card"
            >
              <Link to="/my-categories/category/$categoryId" params={{ categoryId: category.id }}>
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <TopicIcon icon={category.icon} className="h-5 w-5" />
                </span>
                <span className="mt-4 block w-full">
                  <span className="block text-base font-bold leading-snug text-foreground">
                    {bi(category.title)}
                  </span>
                  <span className="mt-2 block text-sm font-normal leading-relaxed text-muted-foreground">
                    {bi(category.description)}
                  </span>
                </span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {t("categories.explore")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </Button>
          ))}
        </div>
      </section>
    </>
  );
}
