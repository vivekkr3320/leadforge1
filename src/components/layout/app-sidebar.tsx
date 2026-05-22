"use client"

import { 
  Home, 
  Search, 
  Users, 
  Database, 
  Settings, 
  CreditCard,
  Code,
  Download,
  Activity
} from "lucide-react"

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
  SidebarFooter
} from "@/components/ui/sidebar"
import Link from "next/link"

const mainNav = [
  { title: "Dashboard", url: "/dashboard", icon: Home },
  { title: "Search Leads", url: "/dashboard/leads", icon: Search },
  { title: "My Lists", url: "/dashboard/lists", icon: Database },
  { title: "Enrichment", url: "/dashboard/enrichment", icon: Activity },
  { title: "Exports", url: "/dashboard/exports", icon: Download },
]

const settingsNav = [
  { title: "API Platform", url: "/dashboard/api", icon: Code },
  { title: "Billing & Credits", url: "/dashboard/billing", icon: CreditCard },
  { title: "Team", url: "/dashboard/team", icon: Users },
  { title: "Settings", url: "/dashboard/settings", icon: Settings },
]

export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="h-16 flex items-center px-4">
        <div className="font-bold text-lg flex items-center gap-2 text-primary">
          <div className="size-6 bg-primary rounded-md flex items-center justify-center">
            <div className="size-3 bg-primary-foreground rounded-full"></div>
          </div>
          LeadForge
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton>
                    <Link href={item.url} className="flex items-center gap-2">
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
        <SidebarGroup>
          <SidebarGroupLabel>Configuration</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton>
                    <Link href={item.url} className="flex items-center gap-2">
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-full bg-muted flex items-center justify-center font-medium text-xs">
            JD
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium">John Doe</span>
            <span className="text-xs text-muted-foreground">Pro Plan • 450 credits</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
