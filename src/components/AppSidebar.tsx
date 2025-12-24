import { LayoutDashboard, Package, Users, ShoppingBag, Calendar, MapPin, FileText, Leaf,Megaphone} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";

const menuItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Categories", url: "/categories", icon: Leaf },
  { title: "Service Offerings", url: "/service-offerings", icon: FileText },
  { title: "Products", url: "/products", icon: Package },
  { title: "Vendors", url: "/vendors", icon: ShoppingBag },
  { title: "Users", url: "/users", icon: Users },
  { title: "Subscriptions", url: "/subscriptions", icon: Calendar },
  { title: "Communities", url: "/communities", icon: MapPin },
  { title: "Reports", url: "/reports", icon: FileText },
  { title: "Pathology", url: "/pathology-order-report", icon: FileText },
  { title: "Order Report", url: "/order-report", icon: FileText },
  {title : "Marketing",url:"/marketing",icon:Megaphone}
];

export function AppSidebar() {
  const { open } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;

  const isActive = (path: string) => currentPath === path;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border py-4">
        <div className="flex flex-col items-center gap-2 px-4">
          <div className="flex items-center justify-center">
            {/* <Leaf className="h-5 w-5 text-primary-foreground" /> */}
            <img src="/public/images/logo.png" alt="logo" />
          </div>
          {!open && (
            <div className="flex flex-col items-center gap-2 px-4">
              <img src="/public/images/mini_logo.png" alt="logo" />
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Management</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink
                      to={item.url}
                      end
                      className="flex items-center gap-3 px-3 py-2 rounded-md transition-colors hover:bg-sidebar-accent"
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
