import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, playlistTitle, playlistUrl, category, description, message } = body

    // Validate required fields
    if (!name || !email || !playlistTitle || !playlistUrl || !category || !description) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate Spotify URL
    if (!playlistUrl.includes("open.spotify.com/playlist/")) {
      return NextResponse.json({ error: "Invalid Spotify playlist URL" }, { status: 400 })
    }

    // Here you would typically:
    // 1. Save to database/spreadsheet
    // 2. Send email notification
    // For now, we'll simulate success

    // Email content for notification
    const emailContent = `
New Playlist Submission:

Name: ${name}
Email: ${email}
Playlist Title: ${playlistTitle}
Playlist URL: ${playlistUrl}
Category: ${category}
Description: ${description}
Additional Message: ${message || "None"}

Submitted at: ${new Date().toISOString()}
    `

    console.log("Playlist submission received:", emailContent)

    // In a real implementation, you would:
    // - Save to Google Sheets or database
    // - Send email using a service like Resend, SendGrid, or Nodemailer
    // - Example: await sendEmail(process.env.NOTIFICATION_EMAIL, "New Playlist Submission", emailContent)

    return NextResponse.json({ success: true, message: "Playlist submitted successfully" })
  } catch (error) {
    console.error("Error processing playlist submission:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
