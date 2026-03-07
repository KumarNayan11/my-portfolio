import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const maintenanceMode = true; // change to false when done

export function middleware(request: NextRequest) {
  if (maintenanceMode && request.nextUrl.pathname !== "/maintenance") {
    return NextResponse.redirect(new URL("/maintenance", request.url));
  }
}

export const config = {
  matcher: "/((?!_next|favicon.ico).*)",
};