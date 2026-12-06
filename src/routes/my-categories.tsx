import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/my-categories")({
  component: MyCategoriesLayout,
});

function MyCategoriesLayout() {
  return <Outlet />;
}
