import { ArrowUpRight, CalendarDays, FileText, Newspaper, Megaphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { legalUpdateCategories, legalUpdateCopy as copy, legalUpdateSourceTypes, type LegalUpdate } from "@/data/legal-updates";
import { formatLegalUpdateDate } from "@/lib/legal-updates";
import { useLanguage } from "@/lib/i18n";

export function LegalUpdateCard({ update }: { update: LegalUpdate }) {
  const { bi, lang } = useLanguage();
  const SourceIcon = update.source.type === "news-report" ? Newspaper
    : update.source.type === "official-announcement" ? Megaphone : FileText;
  return (
    <article className="min-w-0 rounded-lg border border-border bg-card p-5 sm:p-6" aria-labelledby={`update-${update.id}`}>
      <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span className="font-semibold text-primary">{bi(legalUpdateCategories[update.category])}</span>
        <span className="text-muted-foreground">{bi(update.jurisdiction)}</span>
      </div>
      <h2 id={`update-${update.id}`} className="text-xl font-bold leading-snug text-foreground">{bi(update.headline)}</h2>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" aria-hidden="true" />
          {bi(copy.publicationDate)} <time dateTime={update.publishedOn}>{formatLegalUpdateDate(update.publishedOn, lang)}</time>
        </span>
        {update.decisionOn && <span>{bi(copy.decisionDate)} <time dateTime={update.decisionOn}>{formatLegalUpdateDate(update.decisionOn, lang)}</time></span>}
        {update.notificationOn && update.notificationOn !== update.publishedOn && <span>{bi(copy.notificationDate)} <time dateTime={update.notificationOn}>{formatLegalUpdateDate(update.notificationOn, lang)}</time></span>}
        {update.effectiveOn && <span>{bi(copy.effectiveDate)} <time dateTime={update.effectiveOn}>{formatLegalUpdateDate(update.effectiveOn, lang)}</time></span>}
      </div>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">{bi(update.summary)}</p>
      <div className="mt-5 border-t border-border pt-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
          <span className="inline-flex items-center gap-2 font-medium text-primary"><SourceIcon className="h-4 w-4 shrink-0" aria-hidden="true" />{bi(legalUpdateSourceTypes[update.source.type])}</span>
          <span className="text-muted-foreground">{bi(update.source.publisher)}</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <Button asChild variant="link" className="h-auto max-w-full justify-start whitespace-normal px-0 py-1 text-left">
            <a href={update.source.url} target="_blank" rel="noopener noreferrer" aria-label={`${bi(copy.original)} — ${bi(update.headline)}`}>
              {bi(copy.original)} <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <span className="text-xs text-muted-foreground">{bi(copy.verifiedDate)} <time dateTime={update.review.checkedOn}>{formatLegalUpdateDate(update.review.checkedOn, lang)}</time></span>
        </div>
        {update.supportingSources?.map((source) => (
          <Button key={source.url} asChild variant="link" className="mt-1 h-auto max-w-full justify-start whitespace-normal px-0 py-1 text-left text-xs">
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {bi(copy.supporting)}: {bi(source.publisher)} · {bi(legalUpdateSourceTypes[source.type])} <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
        ))}
      </div>
    </article>
  );
}