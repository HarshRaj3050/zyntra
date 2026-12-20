"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookmarkIcon,
  CalendarDaysIcon,
  ChevronDownIcon,
  CompassIcon,
  CreditCardIcon,
  HouseIcon,
  MessageCircleIcon,
  Settings2Icon,
  UserRoundIcon,
  type LucideIcon,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { motion } from "framer-motion";
import { DashboardAccountMenu } from "./dashboard-account-menu";

const navigationItems: {
  title: string;
  icon: LucideIcon;
  href?: string;
}[] = [
  { title: "Home", icon: HouseIcon, href: "/user/dashboard" },
  { title: "Explore creators", icon: CompassIcon, href: "/user/explore-creators" },
  { title: "Bookings", icon: CalendarDaysIcon },
  { title: "Saved creators", icon: BookmarkIcon },
  { title: "Messages", icon: MessageCircleIcon },
  { title: "Payments", icon: CreditCardIcon },
  { title: "Settings", icon: Settings2Icon },
];

export function UserDashboardSidebar() {
  const { state } = useSidebar();
  const pathname = usePathname();

  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-[#e9e5dc] bg-[#f7f6f2] text-[#29251f]"
    >
      <SidebarHeader className="gap-3 px-2.5 pb-3 pt-4">
        {state === "collapsed" ? (
          <div className="flex justify-center px-1">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-[#1e1e1e] bg-[#e7473e] text-white">
              <UserRoundIcon className="size-5" />
            </div>
          </div>
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="flex w-full items-center gap-2.5 border-none bg-transparent px-1 text-left outline-none focus:ring-0"
              >
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-[#1e1e1e] bg-[#e7473e] text-white">
                  <UserRoundIcon className="size-5" />
                </div>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-sm font-semibold">
                    User Dashboard
                  </p>
                  <p className="truncate text-xs text-[#78736a]">My account</p>
                </div>
                <ChevronDownIcon className="size-4 shrink-0 text-[#4c4943]" />
              </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              asChild
              align="start"
              side="bottom"
              className="mt-2 bg-white p-2"
            >
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                style={{ animation: "none" }}
              >
                <DropdownMenuItem asChild>
                  <Link href="/creator/dashboard">
                    Switch to Creator Dashboard
                  </Link>
                </DropdownMenuItem>
              </motion.div>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        <div className="w-full flex justify-center items-center">
          <Link
            href="/"
            className="flex h-10 w-[90%] items-center justify-center gap-2 rounded-full border border-[#d6e5d9] bg-[#e8f1eb] px- text-sm font-semibold text-[#294337] transition-colors hover:bg-[#dcebe1] group-data-[collapsible=icon]:hidden"
          >
            <CompassIcon className="size-4" />
            <span>Explore creators</span>
          </Link>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="px-2 pt-0">
          <SidebarMenu className="gap-0.5">
            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild={Boolean(item.href)}
                    disabled={!item.href}
                    isActive={item.href === pathname}
                    tooltip={item.title}
                    className="h-9 rounded-md px-2 text-[#39362f] hover:bg-[#efede7] data-[active=true]:bg-[#ece7db] data-[active=true]:font-semibold data-[active=true]:text-[#7a5015]"
                  >
                    {item.href ? (
                      <Link href={item.href}>
                        <Icon className="size-4.5 shrink-0" />
                        <span className="min-w-0 flex-1 truncate">
                          {item.title}
                        </span>
                      </Link>
                    ) : (
                      <>
                        <Icon className="size-4.5 shrink-0" />
                        <span className="min-w-0 flex-1 truncate">
                          {item.title}
                        </span>
                      </>
                    )}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <DashboardAccountMenu />
      <SidebarRail />
    </Sidebar>
  );
}
