import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { LegalActionMap } from "@/components/legal-action-map";
import { Button } from "@/components/ui/button";
import { navigatorCopy, navigatorSituations } from "@/data/legal-aid-navigator";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/legal-aid-navigator/$situationId")({
  head: ({ params }) => {
    const situation = navigatorSituations.find((item) => item.id === params.situationId);
    const title = situation ? `${situation.title.en} Action Map | NyayaDisha` : "Situation Unavailable | NyayaDisha";
    const description = situation?.description.en ?? "Bilingual legal-aid action maps from NyayaDisha.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: SituationActionMapPage,
});

function SituationActionMapPage() {
  const { situationId } = Route.useParams();
  const { bi } = useLanguage();
  const situation = navigatorSituations.find((item) => item.id === situationId);

  if (!situation) {
    return (
      <section className="mx-auto min-h-80 max-w-5xl px-4 py-16 sm:px-6">
        <h1 className="text-3xl font-bold">{bi(navigatorCopy.notFound)}</h1>
        <Button asChild variant="outline" className="mt-6">
          <Link to="/legal-aid-navigator">
            <ArrowLeft aria-hidden="true" /> {bi(navigatorCopy.back)}
          </Link>
        </Button>
      </section>
    );
  }

  return <LegalActionMap situation={situation} />;
}
