/**
 * Resend Email Service Configuration
 *
 * This file initializes the Resend client for sending transactional emails.
 * To use this service:
 * 1. Sign up at https://resend.com
 * 2. Get your API key from https://resend.com/api-keys
 * 3. Add RESEND_API_KEY to your .env.local file
 */

import { Resend } from 'resend'
import { config } from './config'

if (!process.env.RESEND_API_KEY) {
  throw new Error(
    'RESEND_API_KEY is not defined. Please add it to your .env.local file.\n' +
    'Get your API key from https://resend.com/api-keys'
  )
}

export const resend = new Resend(process.env.RESEND_API_KEY)

// Email templates and utilities
export const sendConfirmationEmail = async ({
  to,
  name,
  confirmationUrl,
}: {
  to: string
  name: string
  confirmationUrl: string
}) => {
  try {
    const { data, error } = await resend.emails.send({
      from: config.emailFrom,
      to: [to],
      subject: 'Bestätigen Sie Ihre E-Mail-Adresse',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>E-Mail-Bestätigung</title>
          </head>
          <body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background-color: #0E0E0E;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #0E0E0E;">
              <tr>
                <td align="center" style="padding: 40px 20px;">
                  <table width="600" cellpadding="0" cellspacing="0" style="background-color: #141414; border-top: 2px solid #D7A94B;">
                    <!-- Header -->
                    <tr>
                      <td style="padding: 40px 40px 20px;">
                        <h1 style="margin: 0; font-size: 24px; color: #F5F5F5; font-weight: 600;">
                          Willkommen bei ${config.appName}
                        </h1>
                      </td>
                    </tr>

                    <!-- Content -->
                    <tr>
                      <td style="padding: 0 40px 30px;">
                        <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #BFBFBF;">
                          Hallo ${name},
                        </p>
                        <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #BFBFBF;">
                          vielen Dank für Ihre Registrierung bei ${config.appName}. Um Ihr Konto zu aktivieren, bestätigen Sie bitte Ihre E-Mail-Adresse.
                        </p>
                      </td>
                    </tr>

                    <!-- CTA Button -->
                    <tr>
                      <td style="padding: 0 40px 30px;" align="center">
                        <a href="${confirmationUrl}"
                           style="display: inline-block; padding: 16px 48px; background-color: #D7A94B; color: #0E0E0E; text-decoration: none; font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">
                          E-Mail bestätigen
                        </a>
                      </td>
                    </tr>

                    <!-- Alternative Link -->
                    <tr>
                      <td style="padding: 0 40px 30px;">
                        <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #888888;">
                          Oder kopieren Sie diesen Link in Ihren Browser:<br>
                          <a href="${confirmationUrl}" style="color: #D7A94B; word-break: break-all;">
                            ${confirmationUrl}
                          </a>
                        </p>
                      </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                      <td style="padding: 30px 40px 40px; border-top: 1px solid #2A2A2A;">
                        <p style="margin: 0; font-size: 12px; line-height: 1.6; color: #888888;">
                          Sie haben diese E-Mail erhalten, weil Sie sich bei ${config.appName} registriert haben.
                          Falls Sie sich nicht registriert haben, ignorieren Sie diese E-Mail bitte.
                        </p>
                        <p style="margin: 20px 0 0; font-size: 12px; color: #888888;">
                          © 2025 ${config.appName} | Ein Projekt von Studio Sen
                        </p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
    })

    if (error) {
      console.error('Failed to send confirmation email:', error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error('Failed to send confirmation email:', error)
    return { success: false, error }
  }
}

export const sendWelcomeEmail = async ({
  to,
  name,
}: {
  to: string
  name: string
}) => {
  try {
    const { data, error } = await resend.emails.send({
      from: config.emailFrom,
      to: [to],
      subject: `Willkommen bei ${config.appName}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Willkommen</title>
          </head>
          <body style="margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background-color: #0E0E0E;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #0E0E0E;">
              <tr>
                <td align="center" style="padding: 40px 20px;">
                  <table width="600" cellpadding="0" cellspacing="0" style="background-color: #141414; border-top: 2px solid #D7A94B;">
                    <tr>
                      <td style="padding: 40px;">
                        <h1 style="margin: 0 0 20px; font-size: 24px; color: #F5F5F5; font-weight: 600;">
                          Willkommen bei ${config.appName}, ${name}!
                        </h1>
                        <p style="margin: 0 0 20px; font-size: 16px; line-height: 1.6; color: #BFBFBF;">
                          Ihr Konto wurde erfolgreich erstellt. Wir freuen uns, Sie auf Ihrer Förderreise zu begleiten.
                        </p>
                        <p style="margin: 0 0 30px; font-size: 16px; line-height: 1.6; color: #BFBFBF;">
                          Nächste Schritte:
                        </p>
                        <ul style="margin: 0 0 30px; padding-left: 20px; color: #BFBFBF; font-size: 16px; line-height: 1.8;">
                          <li>Starten Sie den <a href="https://foerderwerk.de/check" style="color: #D7A94B;">Förder-Check</a></li>
                          <li>Erkunden Sie unsere <a href="https://foerderwerk.de/projekte" style="color: #D7A94B;">Referenzprojekte</a></li>
                          <li>Vereinbaren Sie ein <a href="https://foerderwerk.de/about#kontakt" style="color: #D7A94B;">kostenloses Beratungsgespräch</a></li>
                        </ul>
                        <p style="margin: 0; font-size: 14px; color: #888888;">
                          Bei Fragen erreichen Sie uns unter ${config.appEmail}
                        </p>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>
          </body>
        </html>
      `,
    })

    if (error) {
      console.error('Failed to send welcome email:', error)
      return { success: false, error }
    }

    return { success: true, data }
  } catch (error) {
    console.error('Failed to send welcome email:', error)
    return { success: false, error }
  }
}
