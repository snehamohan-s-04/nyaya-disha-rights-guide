import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { citizenCategories } from "@/data/citizen-categories";
import { navigatorSituations } from "@/data/legal-aid-navigator";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches the category index as a separate leaf", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/my-categories").at(-1)?.routeId).toBe("/my-categories/");
  });

  it.each(citizenCategories)("matches $id and each of its existing topic routes", (category) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(`/my-categories/category/${category.id}`);
    expect(matches.at(-1)?.routeId).toBe("/my-categories/category/$categoryId");
    expect(matches.at(-1)?.params).toEqual({ categoryId: category.id });
    for (const topicId of category.topicIds) {
      const topicMatches = router.matchRoutes(`/my-categories/${topicId}`);
      expect(topicMatches.at(-1)?.routeId).toBe("/my-categories/$topicId");
      expect(topicMatches.at(-1)?.params).toEqual({ topicId });
    }
  });

  it("matches the Legal Aid Navigator index and every situation action map", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/legal-aid-navigator").at(-1)?.routeId).toBe(
      "/legal-aid-navigator/",
    );

    for (const situation of navigatorSituations) {
      const matches = router.matchRoutes(`/legal-aid-navigator/${situation.id}`);
      expect(matches.at(-1)?.routeId).toBe("/legal-aid-navigator/$situationId");
      expect(matches.at(-1)?.params).toEqual({ situationId: situation.id });
    }
  });

  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches all existing and newly added navigation pages", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const paths = [
      "/know-your-rights",
      "/legal-help",
      "/faqs",
      "/helplines",
      "/my-categories",
      "/my-categories/cyber",
      "/legal-updates",
      "/legal-aid-eligibility-checker",
      "/bookmarks",
    ];

    for (const path of paths) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId, `Expected ${path} to match a page`).not.toBe(rootRouteId);
    }
  });
});
