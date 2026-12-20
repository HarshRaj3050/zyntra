import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

import { UserDashboardSidebar } from "../dashboard/_components/dashboard-sidebar"

export default function UserExploreCreatorsPage() {
  return (
    <SidebarProvider>
      <UserDashboardSidebar />
      <SidebarInset className="min-h-svh bg-white" />
    </SidebarProvider>
  )
}