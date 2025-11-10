/**
 * Application Configuration
 *
 * Centralized configuration for app-wide constants.
 * These values can be customized via environment variables.
 */

export const config = {
  /**
   * Application name displayed throughout the site
   * @default "SenFunding"
   */
  appName: process.env.NEXT_PUBLIC_APP_NAME || 'SenFunding',

  /**
   * Primary contact email
   * @default "dev@sen.studio"
   */
  appEmail: process.env.NEXT_PUBLIC_APP_EMAIL || 'dev@sen.studio',

  /**
   * Application domain (without protocol)
   * @default "foerderwerk.de"
   */
  appDomain: process.env.NEXT_PUBLIC_APP_DOMAIN || 'foerderwerk.de',

  /**
   * Full email sender address for transactional emails
   */
  get emailFrom() {
    return `${this.appName} <noreply@${this.appDomain}>`
  },

  /**
   * Full meeting notification email sender
   */
  get emailMeetingsFrom() {
    return `${this.appName} Meetings <noreply@${this.appDomain}>`
  },
} as const

// Export individual constants for convenience
export const APP_NAME = config.appName
export const APP_EMAIL = config.appEmail
export const APP_DOMAIN = config.appDomain
