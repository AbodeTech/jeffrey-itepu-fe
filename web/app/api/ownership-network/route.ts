import { after, NextResponse } from "next/server"
import { createAdminClient } from "@/lib/supabase/admin"
import { sendOwnershipNetworkConfirmation } from "@/lib/zepto-mail"

const TABLE = "ownership_network_applications"
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const USERNAME_REGEX = /^[A-Za-z0-9._-]{1,60}$/
const MAX_FIELD_LENGTH = 200

type Body = Record<string, unknown>

function text(body: Body, key: string): string {
  const value = body[key]
  return typeof value === "string" ? value.trim().slice(0, MAX_FIELD_LENGTH) : ""
}

function yesNo(body: Body, key: string): string | null {
  const value = text(body, key)
  return value === "Yes" || value === "No" ? value : null
}

export async function POST(request: Request) {
  let body: Body
  try {
    body = (await request.json()) as Body
  } catch {
    return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 })
  }

  const firstName = text(body, "first_name")
  const lastName = text(body, "last_name")
  const email = text(body, "email").toLowerCase()
  const phone = text(body, "phone")
  const gender = text(body, "gender")
  const ageBracket = text(body, "age_bracket")
  const status = text(body, "status")
  const region = text(body, "region")
  const referralSource = text(body, "referral_source")
  const isLicensedRealtor = yesNo(body, "is_licensed_realtor")

  if (!firstName || !lastName || !email || !phone) {
    return NextResponse.json(
      { error: "First name, last name, email, and phone are required." },
      { status: 400 },
    )
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 })
  }

  if (!gender || !ageBracket || !status || !region || !referralSource || !isLicensedRealtor) {
    return NextResponse.json(
      { error: "Please complete all required fields." },
      { status: 400 },
    )
  }

  const hasAbodeflexAccount = yesNo(body, "has_abodeflex_account")
  const abodeflexEmail = text(body, "abodeflex_email").toLowerCase()
  if (hasAbodeflexAccount === "Yes" && !EMAIL_REGEX.test(abodeflexEmail)) {
    return NextResponse.json(
      { error: "Please provide the email on your AbodeFlex account." },
      { status: 400 },
    )
  }

  // Referral: the username comes from the ?ref= link or the inviter search; the display name is for staff.
  const rawUsername = text(body, "referred_by_username")
  const referredByUsername = USERNAME_REGEX.test(rawUsername) ? rawUsername : null
  const invitedBy = text(body, "referral_name") || null

  const supabase = createAdminClient()

  const { data: existing } = await supabase
    .from(TABLE)
    .select("id")
    .ilike("email", email)
    .limit(1)
    .maybeSingle()

  if (existing) {
    return NextResponse.json({ error: "This email has already applied." }, { status: 409 })
  }

  const { data: inserted, error } = await supabase
    .from(TABLE)
    .insert({
      first_name: firstName,
      last_name: lastName,
      email,
      phone,
      channel: referralSource,
      gender,
      age_bracket: ageBracket,
      status,
      is_licensed_realtor: isLicensedRealtor,
      is_abode_associate: yesNo(body, "is_abode_associate"),
      has_abodeflex_account: hasAbodeflexAccount,
      abodeflex_email: hasAbodeflexAccount === "Yes" ? abodeflexEmail : null,
      region,
      invited_by: invitedBy,
      referred_by_username: referredByUsername,
    })
    .select("id")
    .single()

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({ error: "This email has already applied." }, { status: 409 })
    }
    console.error("[ownership-network] Supabase insert error:", error)
    return NextResponse.json(
      { error: "Failed to save application. Please try again." },
      { status: 500 },
    )
  }

  const applicationId = inserted?.id

  // Runs after the response is sent, but the platform keeps the function alive until it finishes.
  after(async () => {
    let confirmationStatus = "sent"
    try {
      await sendOwnershipNetworkConfirmation({ to_email: email, to_name: firstName })
    } catch (err) {
      console.error(`[ownership-network] Confirmation email failed for ${email}:`, err)
      confirmationStatus = "failed"
    }

    if (!applicationId) return

    const { error: updateError } = await supabase
      .from(TABLE)
      .update({
        confirmation_email_status: confirmationStatus,
        confirmation_email_sent_at: confirmationStatus === "sent" ? new Date().toISOString() : null,
      })
      .eq("id", applicationId)

    if (updateError) {
      console.error("[ownership-network] Failed to record email status:", updateError)
    }
  })

  return NextResponse.json({ success: true }, { status: 201 })
}
