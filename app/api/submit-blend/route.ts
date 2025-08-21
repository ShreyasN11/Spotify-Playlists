import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, blendUrl, message, preferredGenres } = body

    // Validate required fields
    if (!name || !email || !blendUrl) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate Spotify Blend URL
    if (!blendUrl.includes("open.spotify.com/blend/")) {
      return NextResponse.json({ error: "Invalid Spotify blend URL" }, { status: 400 })
    }

    // Here you would typically:
    // 1. Save to database/spreadsheet
    // 2. Send email notification
    // For now, we'll simulate success

    // Email content for notification
    const emailContent = `
New Spotify Blend Request:

Name: ${name}
Email: ${email}
Blend URL: ${blendUrl}
Preferred Genres: ${preferredGenres || "Not specified"}
Message: ${message || "None"}

Submitted at: ${new Date().toISOString()}
    `

    console.log("Blend submission received:", emailContent)

    // In a real implementation, you would:
    // - Save to Google Sheets or database
    // - Send email using a service like Resend, SendGrid, or Nodemailer
    // - Example: await sendEmail(process.env.NOTIFICATION_EMAIL, "New Blend Request", emailContent)

    return NextResponse.json({ success: true, message: "Blend request submitted successfully" })
  } catch (error) {
    console.error("Error processing blend submission:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
