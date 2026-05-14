import { createFileRoute, Outlet, redirect, useLocation } from "@tanstack/react-router";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AdminSidebar } from "@/components/admin/Sidebar";
import { Bell, Search, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/admin")({
  beforeLoad: ({ location }) => {
    // Basic auth check
    const isAuthenticated = localStorage.getItem("admin_user");
    const isLoginPage = location.pathname.replace(/\/$/, "").endsWith("/admin");

    // If not logged in and not on login page, redirect to /admin
    if (!isAuthenticated && !isLoginPage) {
      throw redirect({
        to: "/admin",
      });
    }
  },
  component: AdminLayout,
});

function AdminLayout() {
  const location = useLocation();
  const isLoginPage = location.pathname.replace(/\/$/, "").endsWith("/admin");

  if (isLoginPage) {
    return <Outlet />;
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-[#f8f9fc]">
        <AdminSidebar />
        <SidebarInset className="flex flex-col flex-1 overflow-hidden">
          {/* Dashboard Header */}
          <header className="h-20 flex items-center justify-between px-8 bg-white border-b border-gold/5 sticky top-0 z-30 shadow-sm">
            <div className="flex items-center gap-4 flex-1 max-w-xl">
              <div className="relative w-full group">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground group-focus-within:text-gold transition-colors" />
                <Input 
                  placeholder="Search students, universities, inquiries..." 
                  className="pl-10 h-10 bg-gray-50 border-none focus-visible:ring-1 focus-visible:ring-gold transition-all"
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon" className="rounded-xl border-gold/10 hover:bg-gold/5 text-primary">
                <Globe className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-xl border-gold/10 hover:bg-gold/5 text-primary relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
              </Button>
              <div className="h-8 w-px bg-gold/10 mx-2" />
              <div className="flex items-center gap-3 pl-2">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-primary leading-none">Admin User</p>
                  <p className="text-[10px] text-muted-foreground mt-1">Super Admin</p>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto p-8">
            <div className="max-w-7xl mx-auto">
              <Outlet />
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
