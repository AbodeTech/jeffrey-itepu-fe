import { NextResponse, type NextRequest } from "next/server"
import { ADMIN_COOKIE, isValidSessionValue } from "@/lib/admin/session"

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  if (pathname === "/api/admin-portal/login") {
    return NextResponse.next()
  }

  const valid = await isValidSessionValue(request.cookies.get(ADMIN_COOKIE)?.value)

  if (pathname.startsWith("/api/admin-portal")) {
    if (!valid) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    return NextResponse.next()
  }

  if (pathname === "/admin-portal" || pathname === "/admin-portal/") {
    return NextResponse.next()
  }

  if (pathname.startsWith("/admin-portal") && !valid) {
    const url = request.nextUrl.clone()
    url.pathname = "/admin-portal"
    url.search = ""
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin-portal", "/admin-portal/:path*", "/api/admin-portal/:path*"],
}
