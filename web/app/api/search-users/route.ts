import { NextRequest, NextResponse } from "next/server"
import { searchAcademyUsers } from "@/lib/abodeflex-api"

const MIN_QUERY_LENGTH = 2
const MAX_QUERY_LENGTH = 50

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim() ?? ""

  if (q.length < MIN_QUERY_LENGTH || q.length > MAX_QUERY_LENGTH) {
    return NextResponse.json([])
  }

  try {
    const results = await searchAcademyUsers(q)
    return NextResponse.json(results ?? [])
  } catch (error) {
    console.error("[search-users] lookup failed:", error)
    // Never block the form: an empty list lets the user pick "Nobody invited me".
    return NextResponse.json([])
  }
}
