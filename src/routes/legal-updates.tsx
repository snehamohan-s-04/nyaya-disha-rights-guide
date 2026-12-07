import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LegalUpdateCard } from "@/components/legal-update-card";
import { LegalUpdateFilters } from "@/components/legal-update-filters";
import { legalUpdateCopy as copy } from "@/data/legal-updates";
import { getLegalUpdates, selectLegalUpdates, validateLegalUpdateSearch, type LegalUpdateSearch } from "@/lib/legal-updates";
import { useLanguage } from "@/lib/i18n";

export const Route = createFileRoute("/legal-updates")({
  validateSearch: validateLegalUpdateSearch,
  head: () => ({
    meta: [
      { title: "Legal Updates | NyayaDisha" },
      { name: "description", content: "Human-reviewed legal developments across India and Karnataka, with bilingual summaries and original sources." },
      { property: "og:title", content: "Legal Updates | NyayaDisha" },
      { property: "og:description", content: "Human-reviewed legal developments across India and Karnataka, with bilingual summaries and original sources." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LegalUpdatesPage,
});

function LegalUpdatesPage() {
  const { bi, t } = useLanguage();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const updates = getLegalUpdates();
  const results = selectLegalUpdates(updates, search);
  const active = results.q.trim().length > 0 || results.filter !== "latest" || results.category !== "all";
  function changeSearch(next: LegalUpdateSearch) {
    void navigate({ search: next, resetScroll: false });
  }
  return (
    <>
      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto max-w-6xl px-4 py-14 text-center sm:px-6">
          <h1 className="text-4xl font-bold">{t("updates.title")}</h1>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-muted-foreground">{bi(copy.intro)}</p>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <LegalUpdateFilters q={results.q} filter={results.filter} category={results.category} onChange={changeSearch} />
        <div className="my-6 flex min-h-9 flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
          <p role="status" aria-live="polite" className="text-sm text-muted-foreground">{results.total} {bi(copy.updates)}</p>
          {active && <Button variant="ghost" size="sm" onClick={() => changeSearch({})}>{bi(copy.clear)}</Button>}
        </div>
        {results.items.length > 0 ? (
          <div className="grid items-start gap-5 lg:grid-cols-2">
            {results.items.map((update) => <LegalUpdateCard key={update.id} update={update} />)}
          </div>
        ) : (
          <div className="py-14 text-center">
            <Newspaper className="mx-auto mb-4 h-9 w-9 text-muted-foreground" aria-hidden="true" />
            <h2 className="text-2xl font-bold">{bi(updates.length === 0 ? copy.emptyTitle : copy.noResults)}</h2>
            <p className="mx-auto mt-3 max-w-md text-muted-foreground">{bi(updates.length === 0 ? copy.emptyBody : copy.noResultsBody)}</p>
          </div>
        )}
        {results.pageCount > 1 && (
          <nav aria-label={bi(copy.page)} className="mt-8 flex items-center justify-center gap-4">
            <Button variant="outline" size="icon" aria-label={bi(copy.previous)} disabled={results.page === 1}
              onClick={() => changeSearch({ ...search, page: results.page - 1 })}><ChevronLeft aria-hidden="true" /></Button>
            <span className="min-w-28 text-center text-sm text-muted-foreground">{bi(copy.page)} {results.page} {bi(copy.of)} {results.pageCount}</span>
            <Button variant="outline" size="icon" aria-label={bi(copy.next)} disabled={results.page === results.pageCount}
              onClick={() => changeSearch({ ...search, page: results.page + 1 })}><ChevronRight aria-hidden="true" /></Button>
          </nav>
        )}
        <p className="mt-10 border-l-2 border-gold pl-4 text-sm text-muted-foreground">{bi(copy.disclaimer)}</p>
      </section>
    </>
  );
}