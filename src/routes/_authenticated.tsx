import { createFileRoute, Outlet } from "@tanstack/react-router";
import { TopNav } from "@/components/topnav";

export const Route = createFileRoute("/_authenticated")({
  component: () => (
    <div className="min-h-screen bg-background text-foreground">
      <TopNav />
      <Outlet />
    </div>
  ),
});
