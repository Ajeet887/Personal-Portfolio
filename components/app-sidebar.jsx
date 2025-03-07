import { Calendar, Home, Inbox, Search, Settings } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { FaNetworkWired } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";

// Menu items.
const items = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Services",
    url: "#",
    icon: Inbox,
  },
  {
    title: "My Works",
    url: "#",
    icon: FaNetworkWired,
  },
  {
    title: "About Me",
    url: "#",
    icon: CgProfile,
  },
]

export function AppSidebar() {
  return (
    <Sidebar className="text-green-500" side="right">
      <SidebarContent className="ml-5">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xl mx-4 mb-4 font-semibold text-green-200">Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
