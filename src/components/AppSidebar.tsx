import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useSidebar } from "@/components/ui/sidebar";
import { items } from "@/constants/sidebar";
import { LogOut, User2 } from "lucide-react";

export default function AppSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";
  return (
    <Sidebar collapsible="icon" side="left" variant="sidebar">
      <SidebarHeader
        className={`border-b border-sidebar-border transition-all duration- ${
          isCollapsed ? "h-16" : "h-[33vh]"
        }`}
      >
        <SidebarMenu className="h-full">
          <SidebarMenuItem className="h-full">
            <SidebarMenuButton
              asChild
              className="h-full flex items-center justify-center"
              tooltip={isCollapsed ? "John Doe" : undefined}
              size={isCollapsed ? "lg" : "default"}
            >
              <a
                href="/profile"
                className={`group flex w-full h-full flex-col items-center justify-center gap-3 ${
                  isCollapsed ? "" : "pb-4"
                }`}
              >
                {/* User Avatar */}
                <div
                  className={`flex items-center justify-center bg-linear-to-br from-orange-500 to-red-600 text-white transition-all duration-1000 ${
                    isCollapsed ? "size-9 rounded-md" : "size-28 rounded-full"
                  }`}
                >
                  <User2
                    className={`transition-all duration-1000 ${
                      isCollapsed ? "h-5 w-5" : "h-14 w-14"
                    }`}
                  />
                </div>

                {/* Name (only expanded) */}
                {!isCollapsed && (
                  <div className="text-center">
                    <p className="text-sm font-semibold leading-tight">
                      John Doe
                    </p>
                    <p className="text-xs opacity-60">Administrator</p>
                  </div>
                )}
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    tooltip={isCollapsed ? item.title : undefined}
                  >
                    <item.icon className="h-5 w-5 shrink-0" strokeWidth={2.5} />{" "}
                    {!isCollapsed && <span>{item.title}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip={isCollapsed ? "logout" : undefined}>
              <LogOut className="h-5 w-5 shrink-0" strokeWidth={2.5} />{" "}
              {!isCollapsed && <span>Logout</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
