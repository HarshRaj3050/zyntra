"use client"

import { SidebarTrigger, useSidebar } from "@/components/ui/sidebar"

export function UserDashboardHeader() {
  const { state } = useSidebar()
  const triggerLeft =
    state === "collapsed"
      ? "left-[calc(var(--sidebar-width-icon)_-_15px)]"
      : "left-[calc(var(--sidebar-width)_-_15px)]"

  return (
    <header className="flex min-h-22 items-center justify-between gap-3 border-b border-[#ebe8e2] bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <SidebarTrigger
          className={`fixed ${triggerLeft} top-12 z-10 size-7 shrink-0 rounded-md border border-[#e9e5dc] bg-white text-[#514d46] transition-[left] duration-200 ease-linear hover:bg-[#f7f6f2]`}
          aria-label="Toggle dashboard sidebar"
        />
        <h1 className="truncate text-2xl font-semibold tracking-tight text-[#3d3d3d] sm:text-3xl">
          Your dashboard
        </h1>
      </div>
      <a
        href="/user"
        className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-[#e5e0d7] bg-white px-3 text-sm font-medium text-[#29251f] transition-colors hover:bg-[#faf9f7]"
      >
        Explore creators
      </a>
    </header>
  )
}
