import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TopicIcon } from "@/components/topic-icon";
import { allTopics, citizenCategories } from "@/data/citizen-categories";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/my-categories/category/$categoryId")({
  head: ({ params }) => {
    const category = citizenCategories.find((item) => item.id === params.categoryId);
    const title = category
      ? `${category.title.en} Topics | NyayaDisha`
      : "Category Unavailable | NyayaDisha";
    const description =
      category?.description.en ?? "Explore bilingual citizen-category legal guides on NyayaDisha.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CategoryTopicsPage,
});

function CategoryTopicsPage() {
  const { categoryId } = Route.useParams();
  const { t, bi } = useLanguage();
  const category = citizenCategories.find((item) => item.id === categoryId);
  const topics =
    category?.topicIds.flatMap((id) => {
      const topic = allTopics.find((item) => item.id === id);
      return topic ? [topic] : [];
    }) ?? [];

  return (
    <>
      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <Button asChild variant="ghost" className="-ml-3 mb-5">
            <Link to="/my-categories">
              <ArrowLeft aria-hidden="true" />
              {t("categories.back")}
            </Link>
          </Button>
          <h1 className="text-4xl font-bold">
            {category ? (
              <>
                {t("categories.topicsFor")} {bi(category.title)}
              </>
            ) : (
              t("guide.notFound")
            )}
          </h1>
          {category && (
            <p className="mt-3 text-lg text-muted-foreground">{bi(category.description)}</p>
          )}
        </div>
      </section>
      {category && (
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <p className="mb-6 text-muted-foreground">
            {topics.length} {t("categories.count")}
          </p>
          {topics.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">{t("categories.empty")}</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {topics.map((topic) => (
                <Link
                  key={topic.id}
                  to="/my-categories/$topicId"
                  params={{ topicId: topic.id }}
                  search={{ category: category.id }}
                  className="group rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary/50"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <TopicIcon icon={topic.icon} className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-bold leading-snug group-hover:text-primary">
                    {bi(topic.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {bi(topic.summary)}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    {t("rights.read")} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}
    </>
  );
}
