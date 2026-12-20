import type { User } from "@supabase/supabase-js"

export type AccountInfo = {
  name: string
  email: string
  avatarUrl?: string
}

export function getAccountName(user: User | null, fallback = "Your account") {
  const metadata = user?.user_metadata ?? {}

  return (
    (typeof metadata.preferred_username === "string" &&
      metadata.preferred_username) ||
    (typeof metadata.full_name === "string" && metadata.full_name) ||
    (typeof metadata.name === "string" && metadata.name) ||
    user?.email?.split("@")[0] ||
    fallback
  )
}

export function getAccountInfo(user: User | null): AccountInfo {
  const metadata = user?.user_metadata ?? {}
  const avatarUrl =
    typeof metadata.avatar_url === "string"
      ? metadata.avatar_url
      : typeof metadata.picture === "string"
        ? metadata.picture
        : undefined

  return {
    name: getAccountName(user),
    email: user?.email ?? "",
    avatarUrl,
  }
}
