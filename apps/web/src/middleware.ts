import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  // Protect /app routes
  if (request.nextUrl.pathname.startsWith("/app")) {
    return updateSession(request);
  }

  // Protect /onboarding route
  if (request.nextUrl.pathname === "/onboarding") {
    return updateSession(request);
  }

  // Protect /checkout route
  if (request.nextUrl.pathname === "/checkout") {
    return updateSession(request);
  }

  return updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    "/((?!_next/static|_next/image|favicon.ico|public).*)",
  ],
};


