import type { NextRequest } from "next/server";

import { proxy as protectPrivateRoutes } from "@/lib/supabase/proxy";

export function proxy(request: NextRequest) {
  return protectPrivateRoutes(request);
}

export const config = {
  matcher: ["/user/:path*", "/creator/:path*"],
};
