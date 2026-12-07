import { Search, X, SlidersHorizontal, Clock3, Landmark, MapPin, BookOpen, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { legalUpdateCategories, legalUpdateCopy as copy, type LegalUpdateFilter } from "@/data/legal-updates";
import type { LegalUpdateSearch } from "@/lib/legal-updates";
import { useLanguage } from "@/lib/i18n";

interface Props {
  q: string;
  filter: LegalUpdateFilter;
  category: string;
  onChange: (search: LegalUpdateSearch) => void;
}

export function LegalUpdateFilters({ q, filter, category, onChange }: Props) {
  const { bi } = useLanguage();
  const shortcuts = [
    { id: "latest", label: copy.latest, icon: Clock3 },
    { id: "supreme-court", label: legalUpdateCategories["supreme-court"], icon: Landmark },
    { id: "karnataka", label: copy.karnataka, icon: MapPin },
    { id: "new-laws", label: copy.newLaws, icon: BookOpen },
    { id: "notifications", label: legalUpdateCategories.notifications, icon: Bell },
  ] as const;
  return (
    <div className="space-y-5">
      <div role="group" aria-label={bi(copy.filters)} className="flex flex-wrap gap-2">
        {shortcuts.map(({ id, label, icon: Icon }) => (
          <Button key={id} variant={filter === id ? "default" : "outline"} aria-pressed={filter === id}
            className="h-auto min-h-10 max-w-full whitespace-normal py-2" onClick={() => onChange({ q, filter: id, category, page: 1 })}>
            <Icon aria-hidden="true" />{bi(label)}
          </Button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(180px,260px)]">
        <div className="relative min-w-0">
          <Search className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-muted-foreground" aria-hidden="true" />
          <Input type="search" value={q} aria-label={bi(copy.search)} placeholder={bi(copy.searchPlaceholder)} maxLength={200}
            className="h-11 bg-card pl-10 pr-11 [&::-webkit-search-cancel-button]:hidden"
            onChange={(event) => onChange({ q: event.target.value, filter, category, page: 1 })} />
          {q && <Button variant="ghost" size="icon" className="absolute right-1 top-1 h-9 w-9" aria-label={bi(copy.clearSearch)}
            onClick={() => onChange({ q: "", filter, category, page: 1 })}><X aria-hidden="true" /></Button>}
        </div>
        <Select value={category} onValueChange={(value) => onChange({ q, filter, category: value, page: 1 })}>
          <SelectTrigger aria-label={bi(copy.category)} className="h-11 min-w-0 bg-card"><span className="mr-2 shrink-0"><SlidersHorizontal className="h-4 w-4" aria-hidden="true" /></span><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{bi(copy.allCategories)}</SelectItem>
            {Object.entries(legalUpdateCategories).map(([id, label]) => <SelectItem key={id} value={id}>{bi(label)}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}