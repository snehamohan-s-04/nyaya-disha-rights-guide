import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { NavigatorSituation } from "@/data/legal-aid-navigator";
import { navigatorCopy } from "@/data/legal-aid-navigator";
import { useLanguage } from "@/lib/i18n";

export function NavigatorSituationCard({ situation }: { situation: NavigatorSituation }) {
  const { bi } = useLanguage();

  return (
    <Link
      to="/legal-aid-navigator/$situationId"
      params={{ situationId: situation.id }}
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/50"
    >
      <img
        src={situation.image}
        alt={bi(situation.imageAlt)}
        width={1472}
        height={1104}
        loading="lazy"
        className="aspect-[4/3] w-full object-cover"
      />
      <div className="flex flex-1 flex-col p-6">
        <h2 className="font-display text-2xl font-bold leading-snug text-primary">{bi(situation.title)}</h2>
        <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{bi(situation.description)}</p>
        <span className="mt-5 inline-flex items-center gap-2 font-semibold text-primary">
          {bi(navigatorCopy.viewMap)}
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
