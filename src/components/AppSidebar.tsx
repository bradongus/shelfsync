import { Users, ArrowLeftRight, BarChart3, Settings, BookMarked, ClipboardList, LogOut, BookOpen } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useAuth } from "@/contexts/AuthContext";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";

const mainItems = [
  { title: "Dashboard", url: "/", icon: BarChart3, roles: ["admin", "librarian", "member"] },
  { title: "Catalog", url: "/catalog", icon: BookOpen, roles: ["admin", "librarian", "member"] },
  { title: "Members", url: "/members", icon: Users, roles: ["admin", "librarian"] },
  { title: "Circulation", url: "/circulation", icon: ArrowLeftRight, roles: ["admin", "librarian"] },
];

const adminItems = [
  { title: "Reservations", url: "/reservations", icon: BookMarked, roles: ["admin", "librarian", "member"] },
  { title: "Activity Logs", url: "/logs", icon: ClipboardList, roles: ["admin"] },
  { title: "Settings", url: "/settings", icon: Settings, roles: ["admin"] },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { user, role, signOut } = useAuth();

  const visibleMain = mainItems.filter(i => role && i.roles.includes(role));
  const visibleAdmin = adminItems.filter(i => role && i.roles.includes(role));

  return (
    <Sidebar collapsible="icon" className="border-r border-border">
      <SidebarContent>
        <div className="px-4 py-5">
          {!collapsed ? (
            <div className="flex items-center gap-2">
              <img src="/favicon.ico" alt="ShelfSync" className="h-6 w-6" />
              <span className="text-lg font-bold text-foreground">ShelfSync</span>
            </div>
          ) : (
            <img src="/favicon.ico" alt="ShelfSync" className="h-6 w-6 mx-auto" />
          )}
        </div>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {[...visibleMain, ...visibleAdmin].map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end={item.url === "/"} className="hover:bg-accent transition-colors duration-150" activeClassName="bg-primary/10 text-primary font-medium">
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className="mt-auto px-4 py-4 border-t border-border">
          {!collapsed && user && (
            <div className="mb-3">
              <p className="text-sm font-medium text-foreground truncate">{user.email}</p>
              <Badge variant="secondary" className="mt-1 text-xs capitalize">{role}</Badge>
            </div>
          )}
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={signOut} className="hover:bg-destructive/10 text-destructive">
                <LogOut className="mr-2 h-4 w-4" />
                {!collapsed && <span>Sign Out</span>}
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
