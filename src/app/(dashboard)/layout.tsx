"use client"

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/layout/app-sidebar"
import { Bell } from "lucide-react"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full min-h-screen bg-muted/20">
        <header className="h-16 flex items-center px-6 border-b bg-background w-full">
          <SidebarTrigger />
          <div className="ml-auto flex items-center gap-4 text-muted-foreground">
             <Bell className="size-5 cursor-pointer hover:text-foreground transition-colors" />
          </div>
        </header>
        <div className="p-6 h-[calc(100vh-4rem)] overflow-auto">
          {children}
        </div>
      </main>
    </SidebarProvider>
  )
}
