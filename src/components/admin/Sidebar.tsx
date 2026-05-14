import { 
  LayoutDashboard, 
  GraduationCap, 
  MessageSquare, 
  Settings, 
  LogOut, 
  ChevronRight,
  Image
} from "lucide-react";
import { Link, useLocation } from "@tanstack/react-router";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const items = [
  { title: "Dashboard", url: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Universities", url: "/admin/universities", icon: GraduationCap },
  { title: "Gallery", url: "/admin/gallery", icon: Image },
  { title: "Inquiries", url: "/admin/inquiries", icon: MessageSquare },
  { title: "Settings", url: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const location = useLocation();

  return (
    <Sidebar collapsible="icon" className="border-r border-gold/10 bg-primary/95 backdrop-blur-md">
      <SidebarHeader className="h-20 flex items-center px-6 border-b border-gold/10">
        <div className="flex items-center gap-3">
          <div className="bg-gold p-1.5 rounded-lg shadow-gold">
            <GraduationCap className="w-6 h-6 text-primary" />
          </div>
          <div className="flex flex-col group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-bold text-white uppercase tracking-tighter">MBBS Admin</span>
            <span className="text-[10px] font-semibold text-gold uppercase tracking-widest">Gateway</span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-gold/50 px-6 py-4 uppercase text-[10px] tracking-widest font-bold">Main Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="px-3 gap-1">
              {items.map((item) => {
                const isActive = location.pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.title}
                      className={`
                        h-11 px-4 rounded-xl transition-all duration-300
                        ${isActive 
                          ? "bg-gold text-primary shadow-gold font-bold" 
                          : "text-white/70 hover:bg-white/5 hover:text-gold"}
                      `}
                    >
                      <Link to={item.url}>
                        <item.icon className={`w-5 h-5 ${isActive ? "text-primary" : "text-gold"}`} />
                        <span className="ml-3 group-data-[collapsible=icon]:hidden">{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-gold/10">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center gap-3 p-2 rounded-2xl bg-white/5 border border-white/10 mb-4 group-data-[collapsible=icon]:hidden">
              <Avatar className="h-9 w-9 border border-gold/30">
                <AvatarFallback className="bg-primary text-gold font-bold text-xs">AD</AvatarFallback>
              </Avatar>
              <div className="flex flex-col overflow-hidden">
                <span className="text-sm font-bold text-white truncate">Administrator</span>
                <span className="text-[10px] text-gold/70 truncate">admin@mbbsgateway.com</span>
              </div>
            </div>
            
            <SidebarMenuButton 
              className="w-full h-11 px-4 rounded-xl text-white/70 hover:bg-red-500/10 hover:text-red-400 transition-colors"
              onClick={() => {
                // Logout logic: clear localStorage and redirect
                localStorage.removeItem("admin_user");
                window.location.href = "/admin";
              }}
            >
              <LogOut className="w-5 h-5 text-red-400" />
              <span className="ml-3 group-data-[collapsible=icon]:hidden">Logout</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
