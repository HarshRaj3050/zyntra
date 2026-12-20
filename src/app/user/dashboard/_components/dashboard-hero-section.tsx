"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRightIcon, UserRoundIcon } from "lucide-react"

import { createClient } from "@/lib/supabase/client"

import { getAccountName } from "./dashboard-account-info"

const heroImages = [
  "/user/dashboard/pubg.png",
  "/user/dashboard/freefire.png",
]

export function DashboardHeroSection() {
  const [supabase] = useState(() => createClient())
  const [accountName, setAccountName] = useState("there")
  const [heroImageIndex, setHeroImageIndex] = useState(0)

  useEffect(() => {
    let active = true

    supabase.auth
      .getUser()
      .then(({ data, error }) => {
        if (error) {
          console.error("Unable to load dashboard account name:", error)
          return
        }

        if (active) {
          setAccountName(getAccountName(data.user, "there"))
        }
      })
      .catch((error: unknown) => {
        console.error("Unable to load dashboard account name:", error)
      })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAccountName(getAccountName(session?.user ?? null, "there"))
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [supabase])

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setHeroImageIndex((index) => (index + 1) % heroImages.length)
    }, 10000)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <section className="grid gap-3 lg:grid-cols-[minmax(0,7fr)_minmax(280px,3fr)]">
      <div className="@container relative flex min-h-[280px] overflow-hidden rounded-3xl bg-gradient-to-br from-[#a92b0b] via-[#e84b14] to-[#211d1c] p-6 text-white sm:min-h-[300px] sm:p-8">
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-0 top-4 hidden w-[45%] @min-[700px]:block"
          style={{
            maskImage: "linear-gradient(to right, transparent 0%, black 50%)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 50%)",
          }}
        >
          {heroImages.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 40vw, 55vw"
              className={`object-cover object-right transition-opacity duration-1000 ${
                index === heroImageIndex ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
        </div>
        <div className="relative z-10 flex max-w-full flex-col items-start justify-center @min-[700px]:max-w-[48%]">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/75">
            Welcome back
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Hi, {accountName}
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-6 text-white/80 sm:text-base">
            Discover creators, manage your bookings, and keep your activity all
            in one place.
          </p>
          <Link
            href="/users"
            className="mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-medium text-[#29251f] transition-colors hover:bg-white/90"
          >
            Explore creators
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </div>
      <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-3xl bg-[#171717] p-6 text-white sm:min-h-[300px] sm:p-7">
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 size-40 rounded-full bg-white/[0.04]"
        />
        <div className="relative">
          <div className="mb-5 flex size-11 items-center justify-center rounded-full bg-white/10">
            <UserRoundIcon className="size-5" />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/55">
            Your profile
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight">
            Complete your profile
          </h2>
          <p className="mt-2 max-w-xs text-sm leading-6 text-white/65">
            Share a few details about yourself to make connecting with creators
            easier.
          </p>
        </div>
        <button
          type="button"
          className="relative mt-6 inline-flex h-10 w-fit items-center gap-2 rounded-lg bg-white px-4 text-sm font-medium text-[#191919] transition-colors hover:bg-white/90"
        >
          Set up profile
          <ArrowRightIcon className="size-4" />
        </button>
      </div>
    </section>
  )
}
