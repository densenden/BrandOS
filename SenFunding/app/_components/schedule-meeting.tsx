'use client'

import { useState } from 'react'

interface ScheduleMeetingProps {
  className?: string
}

/**
 * Schedule Meeting Component
 *
 * Simple scheduling interface for consultation bookings.
 * In production, this should integrate with a calendar service like:
 * - Calendly (embed)
 * - Cal.com (open source alternative)
 * - Google Calendar API
 * - Custom booking system
 */
export default function ScheduleMeeting({ className = '' }: ScheduleMeetingProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    preferredDate: '',
    preferredTime: '',
    topic: 'initial-consultation',
    message: '',
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/schedule-meeting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          preferredDate: '',
          preferredTime: '',
          topic: 'initial-consultation',
          message: '',
        })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Failed to schedule meeting:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className={`bg-surface p-8 md:p-12 ${className}`}>
      <div className="border-t border-line mb-6 -mx-8 md:-mx-12" />

      <h3 className="font-sans font-semibold text-xl md:text-2xl text-primary mb-4">
        Beratungsgespräch vereinbaren
      </h3>

      <p className="font-sans text-base text-secondary mb-8 leading-relaxed">
        Vereinbaren Sie ein kostenloses 30-minütiges Erstgespräch. Wir besprechen Ihr Projekt und
        identifizieren passende Fördermöglichkeiten.
      </p>

      {submitStatus === 'success' && (
        <div className="mb-8 p-6 bg-accent/10 border-l-2 border-accent">
          <p className="font-sans text-base text-primary">
            ✓ Vielen Dank! Wir melden uns innerhalb von 24 Stunden bei Ihnen mit Terminvorschlägen.
          </p>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="mb-8 p-6 bg-red-500/10 border-l-2 border-red-500">
          <p className="font-sans text-base text-primary">
            Es ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut oder kontaktieren Sie uns
            direkt per E-Mail.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="name" className="block font-sans text-sm text-secondary mb-2">
              Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-base-dark border border-line text-primary font-sans text-base
                       focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          <div>
            <label htmlFor="email" className="block font-sans text-sm text-secondary mb-2">
              E-Mail *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-base-dark border border-line text-primary font-sans text-base
                       focus:outline-none focus:border-accent transition-colors"
            />
          </div>
        </div>

        {/* Company & Phone */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="company" className="block font-sans text-sm text-secondary mb-2">
              Unternehmen
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-base-dark border border-line text-primary font-sans text-base
                       focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block font-sans text-sm text-secondary mb-2">
              Telefon
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-base-dark border border-line text-primary font-sans text-base
                       focus:outline-none focus:border-accent transition-colors"
            />
          </div>
        </div>

        {/* Preferred Date & Time */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="preferredDate" className="block font-sans text-sm text-secondary mb-2">
              Wunschdatum *
            </label>
            <input
              type="date"
              id="preferredDate"
              name="preferredDate"
              value={formData.preferredDate}
              onChange={handleChange}
              required
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 bg-base-dark border border-line text-primary font-sans text-base
                       focus:outline-none focus:border-accent transition-colors"
            />
          </div>

          <div>
            <label htmlFor="preferredTime" className="block font-sans text-sm text-secondary mb-2">
              Wunschzeit *
            </label>
            <select
              id="preferredTime"
              name="preferredTime"
              value={formData.preferredTime}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-base-dark border border-line text-primary font-sans text-base
                       focus:outline-none focus:border-accent transition-colors"
            >
              <option value="">Bitte wählen...</option>
              <option value="09:00">09:00 Uhr</option>
              <option value="10:00">10:00 Uhr</option>
              <option value="11:00">11:00 Uhr</option>
              <option value="12:00">12:00 Uhr</option>
              <option value="13:00">13:00 Uhr</option>
              <option value="14:00">14:00 Uhr</option>
              <option value="15:00">15:00 Uhr</option>
              <option value="16:00">16:00 Uhr</option>
              <option value="17:00">17:00 Uhr</option>
            </select>
          </div>
        </div>

        {/* Topic */}
        <div>
          <label htmlFor="topic" className="block font-sans text-sm text-secondary mb-2">
            Thema *
          </label>
          <select
            id="topic"
            name="topic"
            value={formData.topic}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-base-dark border border-line text-primary font-sans text-base
                     focus:outline-none focus:border-accent transition-colors"
          >
            <option value="initial-consultation">Erstberatung Förderung</option>
            <option value="startup-funding">Startup-Förderung</option>
            <option value="kmu-digitalization">KMU-Digitalisierung</option>
            <option value="application-support">Antragsunterstützung</option>
            <option value="project-inquiry">Projektanfrage</option>
            <option value="partnership">Partnerschaft</option>
            <option value="other">Sonstiges</option>
          </select>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block font-sans text-sm text-secondary mb-2">
            Nachricht (optional)
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-3 bg-base-dark border border-line text-primary font-sans text-base
                     focus:outline-none focus:border-accent transition-colors resize-none"
            placeholder="Beschreiben Sie kurz Ihr Anliegen..."
          />
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className={`
              w-full px-8 py-4 font-sans text-sm uppercase tracking-wide transition-colors
              ${
                isSubmitting
                  ? 'bg-surface text-muted cursor-not-allowed'
                  : 'bg-accent text-base-dark hover:bg-accent-dark'
              }
            `}
          >
            {isSubmitting ? 'Wird gesendet...' : 'Termin anfragen'}
          </button>
        </div>

        <p className="font-sans text-sm text-muted">
          * Pflichtfelder. Ihre Daten werden vertraulich behandelt und nicht an Dritte weitergegeben.
        </p>
      </form>
    </div>
  )
}
