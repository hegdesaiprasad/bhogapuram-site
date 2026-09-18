import { type NextRequest } from "next/server";

import { updateSession } from "@/lib/supabase/middleware";

export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except static assets, images, and ads.txt.
     * AdSense must receive HTTP 200 on /ads.txt for both apex and www —
     * do not intercept that path here.
     */
    "/((?!_next/static|_next/image|favicon.ico|ads\\.txt|app-ads\\.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|mp4|avif)$).*)",
  ],
};
