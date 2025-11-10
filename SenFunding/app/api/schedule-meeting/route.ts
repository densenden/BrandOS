import { NextRequest, NextResponse } from 'next/server'
import { resend, sendWelcomeEmail } from '@/lib/resend'
import { config } from '@/lib/config'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, company, phone, preferredDate, preferredTime, topic, message } = body

    // Validate required fields
    if (!name || !email || !preferredDate || !preferredTime || !topic) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Format the meeting request email
    const topicLabels: Record<string, string> = {
      'initial-consultation': 'Erstberatung Förderung',
      'startup-funding': 'Startup-Förderung',
      'kmu-digitalization': 'KMU-Digitalisierung',
      'application-support': 'Antragsunterstützung',
      'project-inquiry': 'Projektanfrage',
      'partnership': 'Partnerschaft',
      'other': 'Sonstiges',
    }

    // Send notification to team
    const teamNotification = await resend.emails.send({
      from: config.emailMeetingsFrom,
      to: config.appEmail,
      subject: `Neue Terminanfrage: ${name} - ${topicLabels[topic] || topic}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <title>Neue Terminanfrage</title>
          </head>
          <body style="font-family: 'Inter', sans-serif; background-color: #0E0E0E; margin: 0; padding: 20px;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #141414; border-top: 2px solid #D7A94B; padding: 40px;">
              <h1 style="color: #F5F5F5; margin: 0 0 20px;">Neue Terminanfrage</h1>

              <div style="background-color: #0E0E0E; padding: 20px; margin-bottom: 20px;">
                <h2 style="color: #D7A94B; font-size: 16px; margin: 0 0 15px;">Kontaktdaten</h2>
                <p style="color: #BFBFBF; margin: 5px 0;"><strong>Name:</strong> ${name}</p>
                <p style="color: #BFBFBF; margin: 5px 0;"><strong>E-Mail:</strong> ${email}</p>
                ${company ? `<p style="color: #BFBFBF; margin: 5px 0;"><strong>Unternehmen:</strong> ${company}</p>` : ''}
                ${phone ? `<p style="color: #BFBFBF; margin: 5px 0;"><strong>Telefon:</strong> ${phone}</p>` : ''}
              </div>

              <div style="background-color: #0E0E0E; padding: 20px; margin-bottom: 20px;">
                <h2 style="color: #D7A94B; font-size: 16px; margin: 0 0 15px;">Termindetails</h2>
                <p style="color: #BFBFBF; margin: 5px 0;"><strong>Wunschdatum:</strong> ${new Date(preferredDate).toLocaleDateString('de-DE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                <p style="color: #BFBFBF; margin: 5px 0;"><strong>Wunschzeit:</strong> ${preferredTime} Uhr</p>
                <p style="color: #BFBFBF; margin: 5px 0;"><strong>Thema:</strong> ${topicLabels[topic] || topic}</p>
              </div>

              ${message ? `
              <div style="background-color: #0E0E0E; padding: 20px;">
                <h2 style="color: #D7A94B; font-size: 16px; margin: 0 0 15px;">Nachricht</h2>
                <p style="color: #BFBFBF; margin: 0; white-space: pre-wrap;">${message}</p>
              </div>
              ` : ''}

              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #2A2A2A;">
                <p style="color: #888888; font-size: 12px; margin: 0;">
                  Diese E-Mail wurde automatisch vom SenFunding Terminbuchungs-System gesendet.
                </p>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    // Send confirmation to customer
    const customerConfirmation = await resend.emails.send({
      from: config.emailFrom,
      to: email,
      subject: `Terminanfrage erhalten - ${config.appName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <title>Terminanfrage bestätigt</title>
          </head>
          <body style="font-family: 'Inter', sans-serif; background-color: #0E0E0E; margin: 0; padding: 20px;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #141414; border-top: 2px solid #D7A94B; padding: 40px;">
              <h1 style="color: #F5F5F5; margin: 0 0 20px;">Terminanfrage erhalten</h1>

              <p style="color: #BFBFBF; line-height: 1.6; margin: 0 0 20px;">
                Hallo ${name},
              </p>

              <p style="color: #BFBFBF; line-height: 1.6; margin: 0 0 20px;">
                vielen Dank für Ihre Terminanfrage. Wir haben Ihre Anfrage für ein ${topicLabels[topic] || topic} erhalten.
              </p>

              <div style="background-color: #0E0E0E; padding: 20px; margin: 20px 0;">
                <h2 style="color: #D7A94B; font-size: 16px; margin: 0 0 15px;">Ihre Wunschzeit</h2>
                <p style="color: #BFBFBF; margin: 5px 0;">
                  <strong>${new Date(preferredDate).toLocaleDateString('de-DE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</strong>
                </p>
                <p style="color: #BFBFBF; margin: 5px 0;"><strong>${preferredTime} Uhr</strong></p>
              </div>

              <p style="color: #BFBFBF; line-height: 1.6; margin: 0 0 20px;">
                Wir werden uns innerhalb von 24 Stunden bei Ihnen melden, um den Termin zu bestätigen oder alternative Zeiten vorzuschlagen.
              </p>

              <p style="color: #BFBFBF; line-height: 1.6; margin: 0 0 30px;">
                Bei dringenden Fragen erreichen Sie uns unter:
              </p>

              <div style="background-color: #0E0E0E; padding: 20px; margin-bottom: 20px;">
                <p style="color: #BFBFBF; margin: 5px 0;">
                  📧 <a href="mailto:${config.appEmail}" style="color: #D7A94B;">${config.appEmail}</a>
                </p>
                <p style="color: #BFBFBF; margin: 5px 0;">📞 +49 (0) 69 123 456 789</p>
              </div>

              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #2A2A2A;">
                <p style="color: #888888; font-size: 12px; margin: 0;">
                  © 2025 ${config.appName} | Ein Projekt von Studio Sen
                </p>
              </div>
            </div>
          </body>
        </html>
      `,
    })

    return NextResponse.json({
      success: true,
      message: 'Meeting request sent successfully',
    })
  } catch (error) {
    console.error('Error processing meeting request:', error)
    return NextResponse.json(
      { error: 'Failed to process meeting request' },
      { status: 500 }
    )
  }
}
