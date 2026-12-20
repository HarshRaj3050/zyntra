import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"

import { DashboardHeroSection } from "./_components/dashboard-hero-section"
import { DashboardSchedule } from "./_components/dashboard-schedule"
import { UserDashboardHeader } from "./_components/dashboard-header"
import { UserDashboardSidebar } from "./_components/dashboard-sidebar"

export default function UserDashboardPage() {
  return (
    <SidebarProvider className="lg:h-svh lg:min-h-0 lg:overflow-hidden">
      <UserDashboardSidebar />
      <SidebarInset className="min-h-svh bg-white lg:h-svh lg:min-h-0 lg:overflow-y-auto lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden">
        <UserDashboardHeader />
        <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 pb-8 pt-5 sm:px-6 lg:flex lg:flex-col lg:px-8">
          <DashboardHeroSection />
          <DashboardSchedule />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
