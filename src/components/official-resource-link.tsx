import type { ReactNode } from "react";
import { useLanguage } from "@/lib/i18n";
import type { ResourceDestination } from "@/data/official-resource-links";

export function OfficialResourceLink({
  destination,
  children,
  className,
}: {
  destination: ResourceDestination;
  children: ReactNode;
  className: string;
}) {
  const { bi } = useLanguage();
  if (destination.url) {
    return (
      <a href={destination.url} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <span className={className}>
      {children}
      <span className="block text-sm font-normal text-muted-foreground">
        {destination.review ? bi(destination.review) : null}
      </span>
    </span>
  );
}
