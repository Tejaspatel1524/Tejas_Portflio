import { useState, type FormEvent } from 'react'
import { AlertCircle, Info, Send } from 'lucide-react'
import { Button, Card } from '@/components/ui'
import { cn } from '@/lib/cn'

interface FormValues {
  name: string
  email: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {}

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.'
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }

  return errors
}

const inputBaseClasses =
  'w-full rounded-(--radius-control) border bg-surface px-4 py-3 text-sm text-ink-primary placeholder:text-ink-subtle transition-colors duration-(--duration-fast) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700'

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submittedAttempt, setSubmittedAttempt] = useState(false)

  function handleChange(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
    if (submittedAttempt) {
      setSubmittedAttempt(false)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const nextErrors = validateForm(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedAttempt(false)
      return
    }

    // No backend or email service is connected — do not show a fake success message.
    setSubmittedAttempt(true)
  }

  return (
    <Card as="div" variant="elevated" padding="lg" className="border-border">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
            Message Form
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary">
            Send a message
          </h2>
          <p className="text-sm leading-relaxed text-ink-muted">
            Client-side validation is active. Direct delivery is not yet connected to a backend
            or email service.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-name"
                className="text-sm font-medium text-ink-primary"
              >
                Full name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(event) => handleChange('name', event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Your full name"
                className={cn(
                  inputBaseClasses,
                  errors.name ? 'border-red-600' : 'border-border-strong hover:border-brand-400',
                )}
              />
              {errors.name && (
                <p
                  id="contact-name-error"
                  role="alert"
                  className="inline-flex items-center gap-1.5 text-xs text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-email"
                className="text-sm font-medium text-ink-primary"
              >
                Email address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(event) => handleChange('email', event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                placeholder="you@example.com"
                className={cn(
                  inputBaseClasses,
                  errors.email ? 'border-red-600' : 'border-border-strong hover:border-brand-400',
                )}
              />
              {errors.email && (
                <p
                  id="contact-email-error"
                  role="alert"
                  className="inline-flex items-center gap-1.5 text-xs text-red-700"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>

          {/* Subject */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-subject"
              className="text-sm font-medium text-ink-primary"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={values.subject}
              onChange={(event) => handleChange('subject', event.target.value)}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              placeholder="Internship opportunity, collaboration, or project discussion"
              className={cn(
                inputBaseClasses,
                errors.subject ? 'border-red-600' : 'border-border-strong hover:border-brand-400',
              )}
            />
            {errors.subject && (
              <p
                id="contact-subject-error"
                role="alert"
                className="inline-flex items-center gap-1.5 text-xs text-red-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.subject}</span>
              </p>
            )}
          </div>

          {/* Message */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="contact-message"
              className="text-sm font-medium text-ink-primary"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              value={values.message}
              onChange={(event) => handleChange('message', event.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              placeholder="Share a brief overview of what you would like to discuss..."
              className={cn(
                inputBaseClasses,
                'resize-y',
                errors.message ? 'border-red-600' : 'border-border-strong hover:border-brand-400',
              )}
            />
            {errors.message && (
              <p
                id="contact-message-error"
                role="alert"
                className="inline-flex items-center gap-1.5 text-xs text-red-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          {/* Honest submission status banner */}
          {submittedAttempt && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-(--radius-control) border border-brand-200 bg-brand-50 p-4 text-sm leading-relaxed text-brand-900"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <span className="font-semibold text-brand-900">
                  Form submission is not yet connected
                </span>
                <span className="text-brand-800">
                  Your input passed validation, but no backend or email service is configured
                  to send this message. Please reach out via LinkedIn or GitHub instead.
                </span>
              </div>
            </div>
          )}

          <div className="flex flex-col-reverse items-stretch gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span className="text-center font-mono text-[11px] tracking-[0.1em] text-ink-subtle uppercase sm:text-left">
              Submission not connected
            </span>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              rightIcon={<Send className="h-4 w-4" />}
              className="w-full sm:w-auto"
            >
              Send Message
            </Button>
          </div>
        </form>
      </div>
    </Card>
  )
}
