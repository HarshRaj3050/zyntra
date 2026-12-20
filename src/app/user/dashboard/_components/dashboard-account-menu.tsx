"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpenIcon,
  BellIcon,
  CircleHelpIcon,
  FileClockIcon,
  HomeIcon,
  LogOutIcon,
  MessageCircleMoreIcon,
  MonitorIcon,
  MoreHorizontalIcon,
  MoonIcon,
  Settings2Icon,
  SparklesIcon,
  SunIcon,
} from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SidebarFooter } from "@/components/ui/sidebar";
import { siteConfig } from "@/config/site";
import { createClient } from "@/lib/supabase/client";
import { getAccountInfo, type AccountInfo } from "./dashboard-account-info";

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function DashboardAccountMenu() {
  const router = useRouter();
  const [supabase] = useState(() => createClient());
  const [account, setAccount] = useState<AccountInfo>(() =>
    getAccountInfo(null),
  );
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    let active = true;

    supabase.auth.getUser().then(({ data, error }) => {
      if (error) {
        console.error("Unable to load dashboard account:", error);
        return;
      }

      if (active) {
        setAccount(getAccountInfo(data.user));
      }
    }).catch((error: unknown) => {
      console.error("Unable to load dashboard account:", error);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAccount(getAccountInfo(session?.user ?? null));
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  const handleSignOut = async () => {
    setLoggingOut(true);
    setLogoutError("");

    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Unable to sign out:", error);
      setLogoutError("Could not log out. Please try again.");
      setLoggingOut(false);
    }
  };

  return (
    <SidebarFooter className="border-t border-[#e9e5dc] bg-[#f7f6f2] p-2 text-[#29251f]">
      <div className="flex min-w-0 items-center gap-2">
        <Avatar className="size-8 border border-[#d6d1c8]">
          {account.avatarUrl && (
            <AvatarImage src={account.avatarUrl} alt={account.name} />
          )}
          <AvatarFallback className="bg-[#ece7db] text-xs text-[#7a5015]">
            {getInitials(account.name) || "U"}
          </AvatarFallback>
        </Avatar>

        <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
          <p className="truncate text-sm font-medium">{account.name}</p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Open account menu"
              className="flex size-8 shrink-0 items-center justify-center rounded-full border border-[#d6d1c8] text-[#4c4943] transition-colors hover:bg-[#efede7] hover:text-[#29251f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d6e5d9]"
            >
              <MoreHorizontalIcon className="size-4" />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            side="top"
            align="end"
            sideOffset={8}
            collisionPadding={8}
            className="w-[22rem] max-w-[calc(100vw-1rem)] border border-[#e9e5dc] bg-[#f7f6f2] p-2 text-[#29251f] shadow-xl"
          >
            <div className="flex items-center gap-3 px-2.5 py-2.5">
              <Avatar className="size-9 border border-[#d6d1c8]">
                {account.avatarUrl && (
                  <AvatarImage src={account.avatarUrl} alt={account.name} />
                )}
                <AvatarFallback className="bg-[#ece7db] text-xs text-[#7a5015]">
                  {getInitials(account.name) || "U"}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{account.name}</p>
                <p className="truncate text-sm text-[#78736a]">
                  {account.email}
                </p>
              </div>
              <Settings2Icon
                aria-hidden="true"
                className="size-5 shrink-0 text-[#78736a]"
              />
            </div>

            <DropdownMenuSeparator className="my-1 bg-[#e9e5dc]" />

            <DropdownMenuItem
              asChild
              className="h-10 px-2.5 text-[#39362f] focus:bg-[#efede7] focus:text-[#29251f]"
            >
              <a href={`mailto:${siteConfig.supportEmail}?subject=Feedback`}>
                <MessageCircleMoreIcon className="size-4 text-[#78736a]" />
                Feedback
              </a>
            </DropdownMenuItem>

            <div className="flex h-11 items-center justify-between rounded-md px-2.5 text-sm">
              <span>Theme</span>
              <div
                role="img"
                aria-label="Theme options: system, light, and dark"
                className="flex items-center gap-1 rounded-full border border-[#d6d1c8] bg-white p-0.5"
              >
                <span
                  aria-hidden="true"
                  className="flex size-7 items-center justify-center rounded-full bg-[#ece7db] text-[#7a5015]"
                >
                  <MonitorIcon className="size-3.5" />
                </span>
                <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-full text-[#78736a]">
                  <SunIcon className="size-3.5" />
                </span>
                <span aria-hidden="true" className="flex size-7 items-center justify-center rounded-full text-[#78736a]">
                  <MoonIcon className="size-3.5" />
                </span>
              </div>
            </div>

            <DropdownMenuSeparator className="my-1 bg-[#e9e5dc]" />

            <DropdownMenuItem
              asChild
              className="h-10 px-2.5 text-[#39362f] focus:bg-[#efede7] focus:text-[#29251f]"
            >
              <Link href="/">
                <HomeIcon className="size-4 text-[#78736a]" />
                Home Page
              </Link>
            </DropdownMenuItem>
            
            <DropdownMenuItem
              asChild
              className="h-10 px-2.5 text-[#39362f] focus:bg-[#efede7] focus:text-[#29251f]"
            >
              <a href={`mailto:${siteConfig.supportEmail}?subject=Help`}>
                <CircleHelpIcon className="size-4 text-[#78736a]" />
                Help
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem
              asChild
              className="h-10 px-2.5 text-[#39362f] focus:bg-[#efede7] focus:text-[#29251f]"
            >
              <a
                href="https://github.com/harshraj3050/zyntra#readme"
                target="_blank"
                rel="noreferrer"
              >
                <BookOpenIcon className="size-4 text-[#78736a]" />
                Docs
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem
              disabled={loggingOut}
              onSelect={(event) => {
                event.preventDefault();
                void handleSignOut();
              }}
              className="h-10 px-2.5 text-[#39362f] focus:bg-[#efede7] focus:text-[#29251f]"
            >
              <LogOutIcon className="size-4 text-[#78736a]" />
              {loggingOut ? "Logging out..." : "Log Out"}
            </DropdownMenuItem>

            {logoutError && (
              <p role="alert" className="px-2.5 py-1 text-xs text-red-600">
                {logoutError}
              </p>
            )}

            <DropdownMenuSeparator className="my-2 bg-[#e9e5dc]" />

            <DropdownMenuItem
              asChild
              className="h-10 justify-center bg-[#e8f1eb] text-sm font-medium text-[#294337] focus:bg-[#dcebe1] focus:text-[#294337]"
            >
              <Link href="/prices">
                Upgrade to Pro
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <button
          type="button"
          aria-label="Notifications"
          disabled
          className="relative flex size-8 shrink-0 items-center justify-center rounded-full border border-[#d6d1c8] text-[#4c4943] disabled:cursor-not-allowed group-data-[collapsible=icon]:hidden"
        >
          <BellIcon className="size-4" />
          <span className="absolute right-0 top-0 size-2.5 rounded-full bg-[#388bfd] ring-2 ring-[#f7f6f2]" />
        </button>
      </div>
    </SidebarFooter>
  );
}
