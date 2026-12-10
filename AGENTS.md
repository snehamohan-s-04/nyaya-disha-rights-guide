<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep the five added NyayaDisha placeholder pages as separate leaf routes and reuse `SectionPlaceholder` for their shared bilingual page layout so route metadata stays page-specific.
- Keep citizen-category and topic-guide copy in bilingual data modules, with topic detail pages as a separate dynamic leaf route, so the guides remain extensible and shareable.

- Use an Outlet-only My Categories layout with separate index, category-list, and existing topic-detail leaves; preserve category context in validated optional topic search parameters so back links survive refresh without changing published topic URLs.
- Keep official-resource destinations in the audited shared catalogue and render unverified entries as bilingual, non-clickable review notices; recorded live evidence prevents broken candidates from being presented as verified links.
- Keep Legal Updates in a dedicated bilingual curated model behind a browser-safe data adapter and pure query helpers; public entries require either human review approval or explicit owner publication authorization, which must not alter the independent review status. Other candidate copy and review evidence stay outside the client bundle so later backend integration can preserve the public listing contract.
