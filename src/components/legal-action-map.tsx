import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Info,
  Landmark,
  PhoneCall,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { OfficialResourceLink } from "@/components/official-resource-link";
import {
  allTopics,
  topicGuideDetails,
  type OfficialGuideResource,
} from "@/data/citizen-categories";
import { helplines } from "@/data/content";
import {
  navigatorCopy,
  section12Guide,
  type NavigatorSituation,
} from "@/data/legal-aid-navigator";
import { verifiedResources } from "@/data/official-resource-links";
import { useLanguage } from "@/lib/i18n";

const sectionKeys = ["rights", "actions", "authorities", "legalAid", "documents", "resources"] as const;
type SectionKey = (typeof sectionKeys)[number];

export function LegalActionMap({ situation }: { situation: NavigatorSituation }) {
  const { t, bi } = useLanguage();
  const guides = situation.topicIds.flatMap((topicId) => {
    const topic = allTopics.find((item) => item.id === topicId);
    const guide = topicGuideDetails[topicId];
    return topic && guide ? [{ topic, guide }] : [];
  });
  const selectedHelplines = situation.helplineNumbers.flatMap((number) => {
    const helpline = helplines.find((item) => item.number === number);
    return helpline ? [helpline] : [];
  });
  const resources = new Map<string, OfficialGuideResource>();
  for (const { guide } of guides) {
    for (const resource of guide.resources) resources.set(resource.title.en, resource);
  }
  for (const resource of [verifiedResources.aid, verifiedResources.legalAct, verifiedResources.karnatakaAid]) {
    resources.set(resource.title.en, resource);
  }

  const sectionHeading = (key: SectionKey) => (
    <h2 id={`navigator-${key}`} className="font-display text-2xl font-bold text-primary sm:text-3xl">
      {bi(navigatorCopy.sections[key])}
    </h2>
  );

  return (
    <>
      <section className="border-b border-border bg-secondary/60">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <Button asChild variant="ghost" className="-ml-3 mb-5">
            <Link to="/legal-aid-navigator">
              <ArrowLeft aria-hidden="true" /> {bi(navigatorCopy.back)}
            </Link>
          </Button>
          <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
            {bi(navigatorCopy.mapEyebrow)}
          </p>
          <h1 className="mt-2 text-4xl font-bold leading-tight sm:text-5xl">{bi(situation.title)}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {bi(situation.description)}
          </p>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{bi(navigatorCopy.mapIntro)}</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6" aria-label={bi(navigatorCopy.mapEyebrow)}>
        {situation.urgent && (
          <aside className="mb-10 flex gap-4 rounded-lg border border-gold/60 bg-accent p-5 text-accent-foreground">
            <PhoneCall className="mt-1 h-6 w-6 shrink-0" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl font-bold">{bi(situation.urgent.title)}</h2>
              <p className="mt-1 leading-relaxed">{bi(situation.urgent.text)}</p>
            </div>
          </aside>
        )}

        <ol className="relative ml-5 space-y-12 border-l-2 border-border sm:ml-7">
          <li className="relative pl-8 sm:pl-12">
            <StepNumber number={1} />
            <section aria-labelledby="navigator-rights">
              {sectionHeading("rights")}
              <div className="mt-5 space-y-5">
                {guides.map(({ topic }) => (
                  <article key={topic.id} className="rounded-lg border border-border bg-card p-5">
                    <h3 className="text-xl font-bold">{bi(topic.title)}</h3>
                    <ul className="mt-4 space-y-3">
                      {topic.rights.map((right) => (
                        <li key={right.en} className="flex gap-3 leading-relaxed">
                          <Check className="mt-1 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                          <span>{bi(right)}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          </li>

          <li className="relative pl-8 sm:pl-12">
            <StepNumber number={2} />
            <section aria-labelledby="navigator-actions">
              {sectionHeading("actions")}
              <div className="mt-5 space-y-5">
                {guides.map(({ topic }) => (
                  <article key={topic.id} className="rounded-lg border border-border bg-card p-5">
                    <h3 className="text-xl font-bold">{bi(topic.title)}</h3>
                    <ol className="mt-4 space-y-3">
                      {topic.steps.map((step, index) => (
                        <li key={step.en} className="flex gap-3 leading-relaxed">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                            {index + 1}
                          </span>
                          <span>{bi(step)}</span>
                        </li>
                      ))}
                    </ol>
                  </article>
                ))}
              </div>
            </section>
          </li>

          <li className="relative pl-8 sm:pl-12">
            <StepNumber number={3} />
            <section aria-labelledby="navigator-authorities">
              {sectionHeading("authorities")}
              <ul className="mt-5 space-y-4 rounded-lg border border-border bg-card p-5">
                {situation.authorities.map((authority) => (
                  <li key={authority.en} className="flex gap-3 leading-relaxed">
                    <Landmark className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{bi(authority)}</span>
                  </li>
                ))}
              </ul>
            </section>
          </li>

          <li className="relative pl-8 sm:pl-12">
            <StepNumber number={4} />
            <section aria-labelledby="navigator-legalAid">
              {sectionHeading("legalAid")}
              <div className="mt-5 rounded-lg border border-gold/50 bg-card p-5 sm:p-6">
                <p className="font-semibold leading-relaxed">{bi(situation.legalAidHint)}</p>
                <h3 className="mt-6 font-display text-xl font-bold">{bi(section12Guide.title)}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{bi(section12Guide.intro)}</p>
                <ul className="mt-4 space-y-3">
                  {section12Guide.categories.map((category) => (
                    <li key={category.en} className="flex gap-3 leading-relaxed">
                      <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                      <span>{bi(category)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-lg bg-secondary p-4">
                  <h3 className="font-display text-xl font-bold">{bi(section12Guide.incomeTitle)}</h3>
                  <p className="mt-2 leading-relaxed">{bi(section12Guide.income)}</p>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold">{bi(section12Guide.confirmationTitle)}</h3>
                <ol className="mt-3 space-y-3">
                  {section12Guide.confirmationSteps.map((step, index) => (
                    <li key={step.en} className="flex gap-3 leading-relaxed">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                        {index + 1}
                      </span>
                      <span>{bi(step)}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{bi(section12Guide.sourceNote)}</p>
              </div>
            </section>
          </li>

          <li className="relative pl-8 sm:pl-12">
            <StepNumber number={5} />
            <section aria-labelledby="navigator-documents">
              {sectionHeading("documents")}
              <ul className="mt-5 space-y-4 rounded-lg border border-border bg-card p-5">
                {situation.documents.map((document) => (
                  <li key={document.en} className="flex gap-3 leading-relaxed">
                    <FileText className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                    <span>{bi(document)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{bi(navigatorCopy.documentsNote)}</p>
            </section>
          </li>

          <li className="relative pl-8 sm:pl-12">
            <StepNumber number={6} />
            <section aria-labelledby="navigator-resources">
              {sectionHeading("resources")}
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <div className="rounded-lg bg-primary p-5 text-primary-foreground">
                  <h3 className="font-display text-xl font-bold">{t("helpline.title")}</h3>
                  <ul className="mt-4 space-y-3">
                    {selectedHelplines.map((helpline) => (
                      <li key={helpline.number}>
                        <a
                          href={`tel:${helpline.number}`}
                          className="flex items-center justify-between gap-3 rounded-md border border-primary-foreground/20 px-4 py-3 transition-colors hover:bg-primary-foreground/10"
                        >
                          <span className="font-semibold">{bi(helpline.service)}</span>
                          <span className="flex items-center gap-2 font-display text-xl font-bold text-gold">
                            <PhoneCall className="h-4 w-4" aria-hidden="true" />
                            {helpline.number}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-border bg-card p-5">
                  <h3 className="font-display text-xl font-bold">{t("guide.resources")}</h3>
                  <ul className="mt-4 space-y-3">
                    {[...resources.values()].map((resource) => (
                      <li key={resource.title.en}>
                        <OfficialResourceLink
                          destination={resource}
                          className={resource.url
                            ? "inline-flex max-w-full items-start gap-2 font-semibold text-primary underline underline-offset-4"
                            : "flex max-w-full flex-col items-start gap-1 font-semibold text-primary"}
                        >
                          <span className="break-words">{bi(resource.title)}</span>
                          {resource.url && <ArrowUpRight className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />}
                        </OfficialResourceLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </li>
        </ol>
      </section>

      <section className="border-t border-border bg-secondary/60">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-primary">{bi(navigatorCopy.detailedGuides)}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {guides.map(({ topic }) => (
              <Button key={topic.id} asChild variant="outline" className="h-auto justify-between whitespace-normal py-4 text-left">
                <Link to="/my-categories/$topicId" params={{ topicId: topic.id }}>
                  <span>{bi(topic.title)}</span>
                  <ArrowRight className="ml-3 h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </Button>
            ))}
          </div>
          <aside className="mt-8 flex gap-3 rounded-lg border border-gold/50 bg-accent p-5">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-accent-foreground" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-accent-foreground">{t("common.disclaimer")}</p>
          </aside>
          <Button asChild variant="ghost" className="-ml-3 mt-5">
            <Link to="/legal-aid-navigator">
              <ArrowLeft aria-hidden="true" /> {bi(navigatorCopy.back)}
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}

function StepNumber({ number }: { number: number }) {
  return (
    <span
      className="absolute -left-[1.15rem] top-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-primary bg-card font-display text-base font-bold text-primary sm:-left-[1.45rem] sm:h-11 sm:w-11 sm:text-lg"
      aria-hidden="true"
    >
      {number}
    </span>
  );
}
