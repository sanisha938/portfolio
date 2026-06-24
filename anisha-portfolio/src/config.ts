// Centralized contact details and links, sourced from .env (VITE_ vars).
// Fallbacks keep the app working if an env value is missing.

// Ensure external links have a protocol; otherwise the browser treats
// "www.linkedin.com/..." as a relative path under the current origin.
function normalizeUrl(url: string | undefined): string {
  if (!url) return '#'
  const trimmed = url.trim()
  if (trimmed === '' || trimmed === '#') return '#'
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
}

export const contact = {
  email: import.meta.env.VITE_CONTACT_EMAIL || '',
  phone: import.meta.env.VITE_CONTACT_PHONE || '',
  linkedin: normalizeUrl(import.meta.env.VITE_LINKEDIN_URL),
  github: normalizeUrl(import.meta.env.VITE_GITHUB_URL),
}

// `tel:` and `mailto:` need the raw values; strip spaces from the phone.
export const telHref = `tel:${contact.phone.replace(/\s+/g, '')}`
export const mailHref = `mailto:${contact.email}`
