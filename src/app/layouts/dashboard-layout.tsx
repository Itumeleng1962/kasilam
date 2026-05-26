import { Outlet } from "react-router";
import { DashboardSidebar } from "../components/dashboard-sidebar";

export function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />
      <main className="flex-1 lg:ml-64">
        <Outlet />
      </main>
    </div>
  );
}
